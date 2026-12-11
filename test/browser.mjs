import { start, log } from "./server.mjs";
import { createRequire } from "node:module";
const { chromium, devices } = createRequire(import.meta.url)("playwright");
const srv = await start(8788);
const b = await chromium.launch();
const out = [];
const ok = (c, m) => { out.push((c ? "PASS " : "FAIL ") + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const pg = await ctx.newPage();
  const errs = [], ext = [];
  pg.on("pageerror", e => errs.push(e.message));
  pg.on("console", m => { if (m.type() === "error" && !/status of 403/.test(m.text())) errs.push(m.text()); });
  pg.on("request", r => { if (!r.url().startsWith("http://localhost")) ext.push(r.url()); });
  // a player who already finished village 1 and was standing in village 2
  await pg.goto("http://localhost:8788/play/");
  await pg.evaluate(() => { localStorage.setItem("wortwelt.v2", JSON.stringify({ L: { x: [1, 1] }, u: 1, cur: 1, seen: { all: 1, welcome: 1 } })); });
  await pg.reload(); await pg.waitForTimeout(1500);
  ok(/Lindenau/.test(await pg.textContent("#where")), "unlicensed player is put back in village 1: " + (await pg.textContent("#where")).trim());
  ok(await pg.evaluate(() => !!window.WW_PAY && !window.WW_PAY.ok()), "trial mode");
  ok(await pg.evaluate(() => typeof window.claude.use === "function"), "platform shim loaded");
  await pg.click("#bMap"); await pg.waitForTimeout(300);
  await pg.click('[data-act="go"]'); await pg.waitForTimeout(400);
  const t = await pg.textContent("#panel");
  ok(/Weiter nach/.test(t) && /\$10/.test(t) && /Lizenzschlüssel/.test(t), "map travel shows paywall");
  ok(!/KI/.test(t), "paywall does not promise AI");
  await pg.screenshot({ path: "test/paywall.png" });
  await pg.fill("#lki", "NOPE-KEY-1234"); await pg.click("#lkf button"); await pg.waitForTimeout(500);
  ok(/funktioniert nicht/.test(await pg.textContent("#lkm")), "wrong key message: " + await pg.textContent("#lkm"));
  await pg.fill("#lki", "GOOD-KEY-1234"); await pg.click("#lkf button"); await pg.waitForTimeout(2500);
  ok(await pg.evaluate(() => window.WW_PAY.ok()), "good key unlocks");
  ok(/Birkenfeld|Dorf 2|2\./.test(await pg.textContent("#where")) || !/Lindenau/.test(await pg.textContent("#where")), "travelled on after unlocking: " + (await pg.textContent("#where")).trim());
  await pg.reload(); await pg.waitForTimeout(1500);
  ok(await pg.evaluate(() => window.WW_PAY.ok()) && !/Lindenau/.test(await pg.textContent("#where")), "licence and village kept after reload");
  await pg.click("#bPass"); await pg.waitForTimeout(300);
  ok(/Vollversion – danke/.test(await pg.textContent("#panel")), "passport shows full version");
  // old licence check -> weekly recheck; revoked key removed
  await pg.evaluate(() => localStorage.setItem("ww_licence", JSON.stringify({ key: "NOPE-KEY-1234", instance: "inst-abc", checked: 0 })));
  await pg.reload(); await pg.waitForTimeout(1500);
  ok(await pg.evaluate(() => !localStorage.getItem("ww_licence")), "refunded key is removed on weekly re-check");
  ok(log.lemon.some(l => l.url.endsWith("validate")), "re-check called validate");
  ok(errs.length === 0, "no page errors " + errs.join(" | "));
  ok(ext.length === 0, "no requests to other sites " + ext.join(" "));
  // fresh visitor on a phone: welcome shows
  const ph = await b.newContext({ ...devices["iPhone 13"] });
  const pp = await ph.newPage(); const perr = [];
  pp.on("pageerror", e => perr.push(e.message));
  await pp.goto("http://localhost:8788/play/"); await pp.waitForTimeout(2000);
  ok(/Willkommen|Welcome/i.test(await pp.textContent("#panel")), "phone: welcome shows");
  ok(perr.length === 0, "phone: no errors " + perr.join(" | "));
} finally { console.log(out.join("\n")); await b.close(); srv.close(); }
