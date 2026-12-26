// Checks the Spanish course texts: every sentence may only use words of the course (names and set phrases excepted).
import fs from "node:fs";
global.window = globalThis;
const dir = new URL(".", import.meta.url).pathname;
for (const f of ["verbs", "words", "data", "gram", "extra", "ctx", "scenes", "v2", "v3"])
  if (fs.existsSync(dir + f + ".js")) (0, eval)(fs.readFileSync(dir + f + ".js", "utf8"));
const lang = fs.readFileSync(dir + "lang.js", "utf8");
const setOf = (n) => eval(lang.match(new RegExp("const " + n + "=(new Set\\(.*?\\));"))[1]);
const names = setOf("ES_NAMES"), ok = setOf("UNK_OK");
const BASE = "el la los las un una unos unas al del me te lo le les nos mí ti conmigo contigo mis tus sus esta esto estos estas ellas nosotras días gusta gustan se".split(" ");
const words = window.W5K.trim().split("\n").map((l) => l.split("|"));
// FV[v]: every form a player may meet in village v (words of that village and the ones before)
const FV = [], KV = [];
for (let v = 0; window.CUM[v] <= words.length; v++) {
  const F = new Set(BASE); FV.push(F); KV.push(new Set(words.slice(0, window.CUM[v]).map((w) => w[0])));
  for (const [w, pl, en] of words.slice(0, window.CUM[v])) {
    const b = w.replace(/^(el|la) /, "");
    for (const p of (w + " " + pl).toLowerCase().match(/\p{L}+/gu)) F.add(p);
    if (window.ADJ4.has(b)) window.ADJF(b).forEach((x) => F.add(x));
    [...(window.ADJX[b] || []), ...(window.FEMF[b] || [])].forEach((x) => F.add(x));
    if (/^to /.test(en)) { const c = window.ES_VERB(w); [...c.pres, c.imp].forEach((x) => F.add(x)); if (v > 1) c.pret.forEach((x) => F.add(x)); }
  }
}
const vOf = (i) => window.CUM.findIndex((c) => i < c);
let bad = 0, seen = new Map();
const test = (src, es, v) => {
  for (const t of String(es).match(/\p{L}+/gu) || [])
    if (!FV[v].has(t.toLowerCase()) && !names.has(t.toLowerCase()) && !ok.has(t.toLowerCase())) { console.log(src, "|", es, "→", t); bad++; }
};
words.forEach((w, i) => { test("word", w[3], vOf(i)); if (w.length !== 8 || !w[3] || !w[4]) { console.log("bad line", w.join("|")); bad++; } });
let v = 0, count = [];
for (const l of window.CTX.split("\n")) {
  if (/^#\d/.test(l)) { v = +l.slice(1); count[v] = 0; continue; }
  const p = l.split("|"); if (p.length < 2) { if (l.trim()) { console.log("no English", l); bad++; } continue; }
  count[v]++; test("ctx", p[0], v); if (seen.has(p[0])) { console.log("double", p[0]); bad++; } seen.set(p[0], 1);
}
v = 0;
for (const l of window.CONVO.split("\n")) {
  if (l[0] === "@") { const i = words.findIndex((w) => w[0] === l.slice(1)); if (i < 0) { console.log("no such word", l); bad++; } v = vOf(i); }
  const p = l.split("|"); if (p.length > 3) { test("convo", p[0], v); test("convo", p[2], v); }
}
window.DIARY.forEach((d, v) => d.forEach((l) => test("diary", l[0], v)));
window.STORIES.forEach((s, v) => { s.lines.forEach((l) => test("story", l[0], v)); s.q.forEach((q) => [q[0], ...q.slice(2)].forEach((x) => test("story", x, v))); });
window.WRITE.forEach((w, v) => { test("write", w.de, v); test("write", w.model, v); });
window.PATTERNS.forEach((ps, v) => ps.forEach((p) => p.s.forEach((l) => test("pattern", l[0], v))));
window.SPEAK.forEach((s) => { test("speak", s.q, s.v); test("speak", s.m, s.v); if (!new RegExp(s.need, "iu").test(s.m)) { console.log("speak model", s.q); bad++; } });
window.GRAMMAR.forEach((g, i) => g.q.forEach((q) => { test("grammar", q[0].replace(/\([^)]*\)/g, "") + " " + q[1], i / 3 | 0); if (new Set(q.slice(1, 4)).size < 3 || !q[5]) { console.log("question", q[0]); bad++; } }));
for (const k of ["GX", "GEASY", "GIDEA", "GCHEAT", "GWHY"]) if (window[k].length !== window.GRAMMAR.length) { console.log(k, "has", window[k].length, "lessons"); bad++; }
window.GX.forEach((g, i) => [...g.ex, ...g.b, ...(window.GPLUS[i]?.ex || [])].forEach((e) => { const t = e.p.map((x) => x[0]).join(" "); test("formula", t, i / 3 | 0); if (i > 2) e.p.forEach((x) => { if (!window.PGLOSS[x[0]] && !(window.PGLOSS2[i] || {})[x[0]]) { console.log("no gloss", i, x[0]); bad++; } }); }));
for (const sc of window.SCENES || []) {
  sc.l.forEach((l) => test(sc.id, l[1], sc.v)); sc.q.forEach((q) => [q[0], ...q.slice(2)].forEach((x) => test(sc.id, x, sc.v)));
  for (const k of sc.k) if (!KV[sc.v].has(k)) { console.log(sc.id, "unknown key", k); bad++; }
}
console.log(words.length + " words, " + count.join(" + ") + " sentences, " + (window.SCENES || []).length + " scenes, " + bad + " problems");
process.exit(bad ? 1 : 0);
