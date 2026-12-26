// Plays the Spanish course (public/es) in a real browser: node test/spanish.mjs
import { start } from "./server.mjs";
import { createRequire } from "node:module";
const { chromium, devices } = createRequire(import.meta.url)("playwright");
const srv = await start(8789);
const b = await chromium.launch();
const out = [];
const ok = (c, m) => out.push((c ? "PASS " : "FAIL ") + m);
const url = "http://localhost:8789/es/";
// gives the test access to the game's own functions
const open = async (ctx) => {
  const pg = await ctx.newPage(); pg.setDefaultTimeout(4000);
  pg.errs = []; pg.on("pageerror", (e) => pg.errs.push(e.message)); pg.on("console", (m) => m.type() === "error" && pg.errs.push(m.text()));
  pg.ext = []; pg.on("request", (r) => { if (!r.url().startsWith("http://localhost")) pg.ext.push(r.url()); });
  await pg.route("**/es/", async (r) => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace("const hot=window.claude?.hot;", "window.__e=s=>eval(s);const hot=window.claude?.hot;") }); });
  await pg.goto(url); await pg.waitForTimeout(700);
  return pg;
};
try {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(() => localStorage.getItem("wortwelt.v2") || localStorage.setItem("wortwelt.v2", "german-save"));
  const pg = await open(ctx);
  const ev = (s) => pg.evaluate((x) => window.__e(x), s);
  const panel = () => pg.textContent("#panel");
  ok(/Hola/.test(await panel()), "welcome is in Spanish");
  ok(await ev("WORDS.length===600&&TEACH.length===8&&Object.keys(window.CONVO?CONV:{}).length===31"), "600 words, 8 teachers in village 1, 31 conversations");
  ok(await ev("TEACH.every(t=>CONV[tkey(t)]&&CONV[tkey(t)].length>=4)"), "every teacher has a conversation test");
  ok(await ev("!PAY()"), "nothing is for sale in the beta");

  // word forms lead back to the right word
  const forms = { tengo: "tener", eres: "ser", vamos: "ir", casas: "la casa", buenas: "bueno", del: "de", al: "a", hacerlo: "hacer", conmigo: "yo", amigas: "el amigo", como: "comer", estas: "este" };
  for (const [f, w] of Object.entries(forms)) { const r = await ev(`tokW(${JSON.stringify(f)}).map(w=>w.de)`); if (!r.includes(w)) ok(false, `form ${f} → ${r}`); }
  // verbs
  const c = await ev("['hablar','comer','vivir','ser','ir','tener','hacer','decir','llegar','buscar','empezar','dormir','coger'].map(v=>{const c=window.ES_VERB(v);return c.pres.join(' ')+'|'+c.pret[0]+'|'+c.part})");
  ok(c.join("/") === "hablo hablas habla hablamos hablan|hablé|hablado/como comes come comemos comen|comí|comido/vivo vives vive vivimos viven|viví|vivido/soy eres es somos son|fui|sido/voy vas va vamos van|fui|ido/tengo tienes tiene tenemos tienen|tuve|tenido/hago haces hace hacemos hacen|hice|hecho/digo dices dice decimos dicen|dije|dicho/llego llegas llega llegamos llegan|llegué|llegado/busco buscas busca buscamos buscan|busqué|buscado/empiezo empiezas empieza empezamos empiezan|empecé|empezado/duermo duermes duerme dormimos duermen|dormí|dormido/cojo coges coge cogemos cogen|cogí|cogido", "verb forms are right");

  // grammar check: finds the usual mistakes and leaves right sentences alone
  const bad = { "Es un casa.": "una casa", "Voy a el mercado.": "al", "Yo tiene un perro.": "Yo tengo", "Soy aquí.": "estoy aquí", "Yo gusto el café.": "me gusta", "Quiero un otro café.": "otro", "Tengo mucho comida.": "mucha comida" };
  for (const [s, g] of Object.entries(bad)) { const r = await ev(`gcheck(${JSON.stringify(s)})`); ok(r.some((x) => x.good === g), `grammar check: ${s} → ${r.map((x) => x.good)}`); }
  const wrong = await ev(`ctxIndex().S.map(s=>[s.de,gcheck(s.de)]).filter(x=>x[1].length).map(x=>x[0]+' → '+x[1][0].good)`);
  ok(wrong.length === 0, "grammar check accepts every sentence of the course " + wrong.slice(0, 8).join(" / "));

  // every grammar question: one right answer, different wrong ones, English meaning
  const gq = await ev(`(()=>{WORDS.forEach(w=>{S.L[w.k]=[2,today()+3];const f=fInfo(w);if(f)ftMark(w,f)});S.seen={all:1,welcome:1};return GRAM.flatMap((g,i)=>[...g.q,...genL(i).q]).filter(q=>new Set(q.slice(1,4)).size<3||!q[5]||q.slice(1,4).some(x=>!x)).map(q=>q[0]+':'+q.slice(1,4))})()`);
  ok(gq.length === 0, "grammar questions have three different answers and an English meaning " + gq.slice(0, 5).join(" / "));
  // the past tense stays hidden until its grammar lessons are done
  ok(await ev("!allKnown('Ayer trabajé.')&&!allKnown('Ayer fui a casa.')&&(S.gm.g7=1,allKnown('Ayer trabajé.'))&&!allKnown('Ayer fui a casa.')&&(S.gm.g8=1,allKnown('Ayer fui a casa.'))&&(delete S.gm.g7,delete S.gm.g8,true)"), "past forms appear after their lessons");
  const few = await ev("WORDS.filter(w=>ctxFor(w,{need:1}).length<4).map(w=>w.de)");
  ok(few.length === 0, "every word has at least 4 practice sentences " + few);
  ok(await ev("S.gm.g7=S.gm.g8=1,window.SCENES.length===66&&window.SCENES.every(s=>sceneOk(s))"), "all scenes can be read with the 600 words");

  // the whole exam of both villages with right answers
  await ev(`(()=>{const q0=quiz,g0=gquiz;quiz=(qs,...a)=>{window.__qs=qs;window.__k='w';return q0(qs,...a)};gquiz=(qs,...a)=>{window.__qs=qs;window.__k='g';return g0(qs,...a)};DICT=null})()`);
  const passExam = async () => { await ev("closePanel();exam(ENTS.find(e=>e.t==='npc'&&e.n.kind==='elder').n)"); return pg.evaluate(async () => {
    const W = (ms) => new Promise((r) => setTimeout(r, ms)), P = document.querySelector("#panel"), seen = [];
    let part = null, i = -1, last = "";
    for (let k = 0; k < 160; k++) {
      await W(25);
      const nx = P.querySelector("#nx,[data-act=nx]");
      if (nx && P.querySelector(".fb")) { if (P.querySelector(".fb.no")) { const n = seen.length - 1; if (seen[n] !== "speak" && !/!/.test(seen[n])) seen[n] += "!" + (P.querySelector(".say,h2,.q")?.textContent || "") + P.querySelector(".fb").textContent; } nx.click(); continue; }
      if (/Exam|Aprobado/.test(P.querySelector("h2")?.textContent || "") && P.querySelector(".cert")) return "passed " + seen.filter((x) => /!/.test(x));
      if (part !== window.__qs) { part = window.__qs; i = -1; last = ""; }
      const num = +(P.textContent.match(/Pregunta (\d+)/) || [])[1]; if (!num) { const go = P.querySelector(".acts .btn"); if (/Parte 2/.test(P.textContent) && go) { go.click(); continue; } return "stopped at: " + seen + P.textContent.slice(0, 200); }
      const q = part[num - 1]; if (!q) return "no question " + num;
      if (window.__k === "g") { const b = [...P.querySelectorAll(".opt")].find((x) => x.dataset.x === q[1]); if (!b) return "right answer missing: " + q[0]; b.click(); seen.push("g"); continue; }
      const { w, ty } = q; seen.push(ty);
      const f = P.querySelector("#tf");
      if (ty === "type" && f) { f.querySelector("input").value = w.de; f.requestSubmit(); continue; }
      if (ty === "order") { for (const t of w.ex.match(/\S+/g)) [...P.querySelectorAll(".tile:not([disabled])")].find((x) => x.dataset.w === t && !x.closest("#built"))?.click(); await W(20); continue; }
      if (ty === "speak") { P.querySelector('[data-act="skip"]').click(); continue; }
      const want = ty === "en" || ty === "hear" ? w.en : ty === "de" ? w.de : ty === "art" ? w.art : null;
      const o = [...P.querySelectorAll(".opt")]; const b = want ? o.find((x) => x.dataset.x === want) : o.find((x) => w.forms.some((y) => y.toLowerCase() === x.dataset.x.toLowerCase()) || x.dataset.x.toLowerCase() === w.base.toLowerCase());
      if (!b) return `right answer missing (${ty}): ${w.de} in ${o.map((x) => x.dataset.x)}`;
      b.click();
    }
    return "never finished: " + P.textContent.slice(0, 160);
  }); };
  let how = await passExam();
  ok(/^passed/.test(how), "village 1: exam can be passed: " + how);
  ok(/Campoverde/.test(await panel()) && (await ev("S.u")) === 1, "after the first exam the road to Campoverde is open");
  await ev("closePanel();loadVillage(1)");
  ok(await ev("VG.v===1&&TEACH.length===12&&TEACH.every(t=>CONV[tkey(t)]&&CONV[tkey(t)].length>=4&&CONV[tkey(t)].every(e=>allKnown(e.q)&&allKnown(e.a)))"), "village 2: 12 teachers, each with a conversation");
  how = await passExam();
  ok(/^passed/.test(how), "village 2: exam can be passed: " + how);
  ok(/Mercadal/.test(await panel()) && (await ev("S.u")) === 2, "after the second exam the road to Mercadal is open");
  await ev("closePanel();loadVillage(2)");
  ok(await ev("VG.v===2&&TEACH.length===11&&TEACH.every(t=>CONV[tkey(t)]&&CONV[tkey(t)].length>=4&&CONV[tkey(t)].every(e=>allKnown(e.q)&&allKnown(e.a)))&&window.SCENES.filter(s=>s.v===2).every(s=>TEACH.some(t=>t.name===s.who))"), "village 3: 11 teachers, each with a conversation and scenes");
  how = await passExam();
  ok(/^passed/.test(how), "village 3: exam can be passed: " + how);
  ok(/Ya sabes tus primeras seiscientas palabras/.test(await panel()) && !/Puenteclaro/.test(await panel()), "after the exam no promise of a village that is not there yet");
  await ev("closePanel();travel(3,'west')"); await pg.waitForTimeout(200);
  ok(/en construcción/.test(await panel()), "village 4 is shown as under construction");
  ok(await pg.evaluate(() => localStorage.getItem("wortwelt.v2") === "german-save"), "the German save is not touched");
  await ev("meta();saveSoon()"); await pg.waitForTimeout(1500);
  await pg.reload(); await pg.waitForTimeout(700);
  ok(await ev("nKnown()===600&&S.u===3"), "progress is kept after a reload");
  ok(pg.errs.length === 0, "no page errors " + pg.errs.join(" | "));
  ok(pg.ext.length === 0, "no requests to other sites " + pg.ext.join(" "));

  const ph = await open(await b.newContext({ ...devices["iPhone 13"] }));
  ok(/Hola/.test(await ph.textContent("#panel")) && ph.errs.length === 0, "phone: welcome shows, no errors " + ph.errs.join(" | "));
} catch (e) { ok(false, "stopped: " + e.message.slice(0, 400)); }
finally { console.log(out.join("\n")); await b.close(); srv.close(); process.exitCode = out.some((x) => x.startsWith("FAIL")) ? 1 : 0; }
