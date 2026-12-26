// Draws the frames of one video on top of the real game and pipes them to ffmpeg.
// Called by make.py: node render.mjs <timeline.json> <out.mp4> <port> [still seconds, comma separated]
import fs from "node:fs";
import path from "node:path";
import { spawn, execSync } from "node:child_process";
import { createRequire } from "node:module";
import { start } from "../test/server.mjs";
let pw;
try { pw = createRequire(import.meta.url)("playwright"); }
catch { pw = createRequire(path.join(execSync("npm root -g").toString().trim(), "x.js"))("playwright"); }

const [, , tlFile, out, port, stills] = process.argv;
const TL = JSON.parse(fs.readFileSync(tlFile, "utf8"));
const FPS = 30;
const srv = await start(+port);
const browser = await pw.chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true })).newPage();
page.on("pageerror", (e) => { console.error("page error:", e.message); process.exitCode = 1; });

// hand the overlay the few game internals it needs
await page.route("**/play/", async (r) => {
  const res = await r.fetch();
  const h = await res.text(), mark = "clock();hud();hint();requestAnimationFrame(loop);";
  if (h.split(mark).length !== 2) throw new Error("the game's start code changed; update render.mjs");
  await r.fulfill({ response: res, body: h.replace(mark, mark + "window.__g={P,S,WORDS,ENTS:()=>ENTS,findPath,interact,loadVillage,closePanel};") });
});
await page.clock.install({ time: new Date("2026-06-01T10:00:00") });
await page.addInitScript(() => localStorage.setItem("wortwelt.v2", JSON.stringify({ L: {}, u: 0, cur: 0, seen: { all: 1, welcome: 1 } })));
await page.goto(`http://localhost:${port}/play/`);
await page.clock.runFor(1500);
const game = TL.type === "game";
await page.addStyleTag({ content: `
  @font-face{font-family:J;src:url(data:font/woff2;base64,${fs.readFileSync(new URL("font.woff2", import.meta.url)).toString("base64")})}
  #top,#tags,#hint,#toast,#vban,#tip{display:none!important}
  #stage{position:fixed!important;left:0;top:0;width:100%;height:${game ? 768 : 1080}px!important}
  ${game ? "#panel .acts,#panel .x{display:none!important}#panel{background:none!important;backdrop-filter:none!important;padding-bottom:150px!important}" : ""}
  #ov{position:fixed;inset:0;z-index:999;font-family:J,sans-serif;color:#1d1b22;text-align:center;pointer-events:none;line-height:1.05}
  #ov .p{position:absolute;left:24px;right:24px;top:92px;background:#fbf7ea;border:4px solid #000;box-shadow:7px 7px 0 rgba(0,0,0,.75);padding:20px 16px 22px}
  #ov .big{font-size:62px}#ov .mid{font-size:38px}#ov .sm{font-size:29px;color:#5a5566}
  #ov img{width:140px;height:140px;image-rendering:pixelated;display:block;margin:6px auto}
  #ov .der{color:#2563eb}#ov .die{color:#d92b45}#ov .das{color:#16924a}
  #ov .o{display:flex;gap:10px;margin-top:14px}#ov .o b{flex:1;font-weight:400;font-size:44px;border:3px solid #000;padding:8px 0;background:#fff}
  #ov .o b.on.der{background:#2563eb;color:#fff}#ov .o b.on.die{background:#d92b45;color:#fff}#ov .o b.on.das{background:#16924a;color:#fff}#ov .o b.off{opacity:.25}
  #ov .bar{height:16px;border:3px solid #000;background:#fff;margin-top:16px}#ov .bar i{display:block;height:100%;background:#ffcc2e}
  #ov .n{position:absolute;top:-22px;left:50%;transform:translateX(-50%);background:#ffcc2e;border:3px solid #000;padding:2px 14px;font-size:27px;white-space:nowrap}
  #ov .row{display:flex;justify-content:center;align-items:flex-end;gap:14px}#ov s{text-decoration-thickness:5px;text-decoration-color:#d92b45}
  #ov .ex{display:flex;align-items:center;gap:12px;text-align:left;margin-top:12px}#ov .ex img{width:74px;height:74px;margin:0}
  #ov .cta{background:#ffcc2e;border:4px solid #000;padding:12px;font-size:36px;margin-top:16px}` });
await page.evaluate((TL) => {
  const ov = document.body.appendChild(Object.assign(document.createElement("div"), { id: "ov" }));
  const g = window.__g, img = (e, col = true, s = 1) => `<img src="${spriteURL(e, col)}" style="transform:scale(${s})">`;
  const pop = (x) => (x < 0 ? 0 : x < .12 ? .8 + x * 3 : x < .24 ? 1.16 - (x - .12) * 1.33 : 1);
  const bar = (x) => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, 100 * (1 - x)))}%"></i></div>`;
  const art = (w) => { const m = w.match(/^(der|die|das) (.*)/); return m ? `<span class="${m[1]}">${m[1]}</span> ${m[2]}` : w; };
  const D = {
    hook: (s) => `<div class="p">${s.emo ? img(s.emo, false) : ""}<div class="big">${s.hook}</div><div class="sm" style="margin-top:10px">${s.sub}</div></div>`,
    cta: (s, x) => `<div class="p"><div class="big" style="color:#c99500">Wortwelt</div><div class="mid" style="margin-top:8px">Learn German by walking through a pixel village</div><div class="cta" style="transform:scale(${1 + .03 * Math.sin(x * 7)})">First village is free<br>Link in bio</div></div>`,
    gender: (s, x) => { const r = x - s.reveal, ok = r >= 0; return `<div class="p"><div class="n">${s.i} of ${s.of}</div>${img(s.emo, ok, ok ? pop(r) : 1)}<div class="big">${ok ? `<span class="${s.a}">${s.a}</span>` : "___"} ${s.w}</div><div class="sm">${s.en.replace(ok ? /^$/ : / –.*/, "")}</div><div class="o">${["der", "die", "das"].map((a) => `<b class="${a} ${ok ? (a === s.a ? "on" : "off") : ""}">${a}</b>`).join("")}</div>${bar(x / s.reveal)}</div>`; },
    parts: (s, x) => { const r = x - s.reveal, ok = r >= 0; return `<div class="p"><div class="n">${s.i} of ${s.of}</div><div class="row">${s.p.map((q) => `<div><div class="big">${q[0]}</div><div class="sm">${q[1]}</div></div>`).join('<div class="big" style="padding-bottom:26px">+</div>')}</div>${ok ? img(s.emo, true, pop(r)) + `<div class="mid">${art(s.w)}</div><div class="big">${s.en}</div>` : '<div style="font-size:140px;height:152px;line-height:152px">?</div><div class="mid">What is it?</div><div class="big">&nbsp;</div>'}${bar(x / s.reveal)}</div>`; },
    friend: (s, x) => { const r = x - s.reveal, ok = r >= 0; return `<div class="p"><div class="n">${s.i} of ${s.of}</div><div class="big">${art(s.w)}</div>${ok ? img(s.emo, true, pop(r)) : img(s.noEmo)}<div class="mid" style="color:#5a5566">${ok ? `not <s>${s.no}</s>` : `“${s.no}”?`}</div><div class="big">${ok ? s.en : "&nbsp;"}</div>${bar(x / s.reveal)}</div>`; },
    rule: (s, x) => `<div class="p"><div class="n">${s.i} of ${s.of}</div><div class="big">${s.end} → ${x < s.reveal ? "?" : `<span class="${s.a}">${s.a}</span>`}</div>${s.ex.map((e, i) => `<div class="ex" style="visibility:${x >= s.at[i] ? "visible" : "hidden"}">${img(e[2], true, pop(x - s.at[i]))}<div><div class="mid">${art(e[0])}</div><div class="sm">${e[1]}</div></div></div>`).join("")}${bar(x / s.reveal)}</div>`,
    cap: (s) => `<div class="p" style="padding:14px 12px"><div class="mid">${s.text}</div></div>`,
  };
  const ents = () => g.ENTS().filter((e) => e.t === "obj");
  const did = new Set();
  const once = (k, f) => { if (!did.has(k)) { did.add(k); f(); } };
  const walk = (x, y) => { g.P.path = g.findPath(x, y); };
  if (TL.type === "game") { const e = ents().find((e) => e.w.k === TL.scenes[1].k); g.P.x = e.x + 90; g.P.y = e.y + 60; }
  let leg = 0;
  window.__draw = (t) => {
    const n = TL.scenes.findIndex((s) => t < s.t + s.d), s = TL.scenes[n < 0 ? TL.scenes.length - 1 : n], x = t - s.t;
    if (TL.type !== "game" && !g.P.path?.length) walk([420, 90, 250][leg % 3], 313 + (leg++ % 2) * 14);
    if (s.k) {
      const e = ents().find((e) => e.w.k === s.k);
      once("w" + s.k, () => { g.closePanel(); walk(e.x, e.y + 14); });
      if (x >= s.open) once("o" + s.k, () => { g.P.path = null; g.interact(e); if (!document.querySelector("#panel").classList.contains("on") || !document.querySelector("#sheet").textContent.includes(e.w.base)) throw new Error("no word card for " + s.k); for (const k in g.S.L) g.S.L[k] = [5, 99999]; g.S.day.n = 0; });
      if (x >= s.shut) once("c" + s.k, () => g.closePanel());
    }
    if (s.v != null) once("v" + s.v, () => { g.closePanel(); for (const w of g.WORDS) if (w.v <= s.v) g.S.L[w.k] = [5, 99999]; g.S.u = s.v; g.S.cur = s.v; g.loadVillage(s.v); g.P.x = 40; g.P.y = 313; walk(700, 313); });
    ov.innerHTML = D[s.type](s, x);
  };
}, TL);
await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 1000));

const frame = async (i) => { await page.evaluate((t) => window.__draw(t), i / FPS); await page.clock.runFor(i % 3 ? 33 : 34); };
const total = Math.round(TL.total * FPS);
if (stills) {
  const want = stills.split(",").map((s) => Math.round(+s * FPS));
  for (let i = 0; i <= Math.max(...want); i++) { await frame(i); if (want.includes(i)) await page.screenshot({ path: `${out}-${i}.jpg`, type: "jpeg", quality: 80, scale: "css" }); }
} else {
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-i", TL.audio, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-threads", "2", "-preset", "medium", "-crf", "19", "-vf", "scale=1080:1920:flags=neighbor:out_range=tv,format=yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-shortest", out], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = 0; i < total; i++) {
    await frame(i);
    const buf = await page.screenshot({ type: "jpeg", quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on("close", r));
  if (code) process.exitCode = 1;
}
await browser.close();
srv.close();
