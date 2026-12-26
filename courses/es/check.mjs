// Checks the Spanish course texts: every sentence may only use words of the course (names and set phrases excepted).
import fs from "node:fs";
global.window = globalThis;
const dir = new URL(".", import.meta.url).pathname;
for (const f of ["verbs", "words", "data", "gram", "extra", "ctx", "scenes"])
  if (fs.existsSync(dir + f + ".js")) (0, eval)(fs.readFileSync(dir + f + ".js", "utf8"));
const lang = fs.readFileSync(dir + "lang.js", "utf8");
const setOf = (n) => eval(lang.match(new RegExp("const " + n + "=(new Set\\(.*?\\));"))[1]);
const names = setOf("ES_NAMES"), ok = setOf("UNK_OK");
const F = new Set([..."el la los las un una unos unas al del me te lo le les nos mí ti conmigo contigo mis tus sus esta esto estos estas ellas nosotras días buen".split(" ")]);
const n5 = (b) => window.ADJ4.has(b) ? [b, b.slice(0, -1) + "a", b + "s", b.slice(0, -1) + "as"] : [b];
const words = window.W5K.trim().split("\n").map((l) => l.split("|"));
for (const [w, pl, en] of words) {
  for (const p of (w + " " + pl).toLowerCase().match(/\p{L}+/gu)) F.add(p);
  n5(w).forEach((x) => F.add(x));
  if (/^to /.test(en)) { const c = window.ES_VERB(w); [...c.pres, c.imp].forEach((x) => F.add(x)); }
}
["gusta", "gustan", "amiga"].forEach((x) => F.add(x));
let bad = 0, seen = new Map();
const test = (src, es) => {
  for (const t of String(es).match(/\p{L}+/gu) || [])
    if (!F.has(t.toLowerCase()) && !names.has(t.toLowerCase()) && !ok.has(t.toLowerCase())) { console.log(src, "|", es, "→", t); bad++; }
};
for (const w of words) test("word", w[3]);
const ctx = window.CTX.split("\n").map((l) => l.split("|")).filter((p) => p.length > 1);
for (const [es, en] of ctx) {
  test("ctx", es); if (seen.has(es)) { console.log("double", es); bad++; } seen.set(es, 1);
  if (!en) { console.log("no English", es); bad++; }
}
for (const l of window.CONVO.split("\n")) { const p = l.split("|"); if (p.length > 3) { test("convo", p[0]); test("convo", p[2]); } }
for (const l of window.DIARY.flat()) test("diary", l[0]);
for (const s of window.STORIES) { s.lines.forEach((l) => test("story", l[0])); s.q.forEach((q) => [q[0], ...q.slice(2)].forEach((x) => test("story", x))); }
for (const p of window.PATTERNS.flat()) p.s.forEach((l) => test("pattern", l[0]));
for (const g of window.GRAMMAR) g.q.forEach((q) => test("grammar", q[0].replace(/\([^)]*\)/g, "") + " " + q[1]));
for (const sc of window.SCENES || []) {
  sc.l.forEach((l) => test(sc.id, l[1])); sc.q.forEach((q) => [q[0], ...q.slice(2)].forEach((x) => test(sc.id, x)));
  for (const k of sc.k) if (!words.some((w) => w[0] === k)) { console.log(sc.id, "unknown key", k); bad++; }
}
console.log(words.length + " words, " + ctx.length + " sentences, " + (window.SCENES || []).length + " scenes, " + bad + " problems");
process.exit(bad ? 1 : 0);
