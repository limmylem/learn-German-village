// Builds a language course from the German game: node courses/build.mjs es
// The engine (game/index.html) stays the single source. This script swaps in the course's language rules (lang.js),
// screen texts (ui.txt), exact source changes (patch.mjs) and word files, and stops if any German is left over.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as acorn from "acorn";
import * as walk from "acorn-walk";
import { pieces } from "./segments.mjs";

const id = process.argv[2];
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.dirname(here);
const dir = path.join(here, id), out = path.join(root, "public", id);
const read = (f) => fs.readFileSync(f, "utf8");
const cfg = await import(path.join(dir, "patch.mjs"));
const problems = [];

// ---- screen texts
const dict = new Map(), used = new Set();
for (const l of read(path.join(dir, "ui.txt")).split("\n")) {
  if (!l.trim() || l.startsWith("#")) continue;
  const i = l.indexOf(" =>");
  if (i < 0) { problems.push("ui.txt: no => in: " + l); continue; }
  const un = (s) => s.trim().replace(/⏎/g, "\n");
  dict.set(un(l.slice(0, i)), un(l.slice(i + 3)));
}
const english = (s) => cfg.english.reduce((t, [a, b]) => t.replace(a, b), s);
const swapText = (v) => {
  const t = v.trim();
  if (dict.has(t)) { used.add(t); return v.replace(t, () => dict.get(t)); }
  return v;
};
const swap = (raw, st) => english(pieces(raw, st).map((p) => (p.type === "text" ? swapText(p.v) : p.v)).join(""));

// ---- exact source changes
let html = read(path.join(root, "game", "index.html"));
for (const [a, b, n = 1] of cfg.patches) {
  const c = html.split(a).length - 1; // a is a text or a pattern
  if (c !== n) problems.push(`patch found ${c} times, expected ${n}: ${String(a).slice(0, 90)}`);
  html = html.split(a).join(b);
}
const i0 = html.lastIndexOf("<script>") + 8, i1 = html.lastIndexOf("</script>");
const js = html.slice(i0, i1);
let head = html.slice(0, i0), tail = html.slice(i1);

// ---- language rules: same-named declarations are replaced
const lang = read(path.join(dir, "lang.js"));
const rules = new Map(), order = [];
for (const n of acorn.parse(lang, { ecmaVersion: 2024 }).body) {
  if (n.type === "FunctionDeclaration") { rules.set(n.id.name, { fn: lang.slice(n.start, n.end) }); order.push(n.id.name); }
  else if (n.type === "VariableDeclaration") for (const d of n.declarations) { rules.set(d.id.name, { kind: n.kind, v: lang.slice(d.start, d.end) }); order.push(d.id.name); }
  else if (n.type === "ExpressionStatement") { const k = "~" + n.start; rules.set(k, { fn: lang.slice(n.start, n.end) }); order.push(k); }
}
const placed = new Set(), edits = [];
const body = acorn.parse(js, { ecmaVersion: 2024 }).body[0].body ?? [];
const emit = (name) => { placed.add(name); const r = rules.get(name); return r.fn ?? `${r.kind} ${r.v};`; };
const translate = (node) => {
  walk.full(node, (x) => {
    if (x.type === "Literal" && typeof x.value === "string") {
      const raw = js.slice(x.start, x.end), q = raw[0];
      const t = x.value.trim();
      if (dict.has(t) || /["<]|\s/.test(x.value) || /[^\x00-\x7f]/.test(x.value) || cfg.english.some(([a]) => new RegExp(a.source, a.flags.replace("g", "")).test(x.value))) {
        const v = swap(x.value, { tag: false });
        if (v !== x.value) edits.push([x.start, x.end, q + v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").split(q).join("\\" + q) + q]);
      }
    } else if (x.type === "TemplateLiteral") {
      const st = { tag: false };
      for (const e of x.quasis) { const v = swap(e.value.raw, st); if (v !== e.value.raw) edits.push([e.start, e.end, v]); }
    }
  });
};
for (const n of body) {
  if (n.type === "FunctionDeclaration") { if (rules.has(n.id.name)) edits.push([n.start, n.end, emit(n.id.name)]); else translate(n); }
  else if (n.type === "VariableDeclaration" && n.declarations.some((d) => rules.has(d.id.name)))
    edits.push([n.start, n.end, n.declarations.map((d) => (rules.has(d.id.name) ? emit(d.id.name) : `${n.kind} ${js.slice(d.start, d.end)};`)).join("\n")]);
  else if (n.type === "VariableDeclaration" && n.declarations.some((d) => d.id.name === "TIPS")) {
    // English help, looked up by the text on the button: translate the keys with the same dictionary
    const obj = n.declarations.find((d) => d.id.name === "TIPS").init, rows = new Map();
    for (const p of obj.properties) {
      const k = p.key.name ?? p.key.value, v = p.value.value;
      const nk = dict.has(k) ? dict.get(k) : null;
      if (nk) { used.add(k); rows.set(nk, english(v)); }
    }
    edits.push([obj.start, obj.end, JSON.stringify(Object.fromEntries(rows))]);
  } else translate(n);
}
edits.sort((a, b) => a[0] - b[0]);
let code = "", at = 0;
for (const [s, e, t] of edits) { if (s < at) throw new Error("overlapping edits at " + js.slice(s, s + 80)); code += js.slice(at, s) + t; at = e; }
code += js.slice(at);
const extra = order.filter((n) => !placed.has(n)).map(emit).join("\n");
const open = body[0].start;
code = code.slice(0, open) + extra + "\n" + code.slice(open);
if (process.env.SHOW) console.log("only in this course:", order.filter((n) => /^[^~]/.test(n)).filter((n) => !new RegExp("\\b(const|let|var|function|,)\\s*" + n.replace("$", "\\$") + "\\b").test(js)).join(" "));

// ---- page around the game
head = swap(head, { tag: false });
for (const [a, b] of cfg.head) { if (!head.includes(a)) problems.push("page text not found: " + a.slice(0, 80)); head = head.split(a).join(b); }
head = head.replace(/<script src="(data2|gram3|convo)\.js"><\/script>\n/g, "");
html = head + code + tail;

// ---- German left over?
global.window = {};
for (const f of ["words", "ctx", "scenes"]) (0, eval)(read(path.join(root, "game", f + ".js")));
const wordsOf = (s) => String(s).toLowerCase().match(/\p{L}+/gu) || [];
const DE = new Set(), OK = new Set(cfg.allow);
const EN = window.CTX.split("\n").concat(window.W5K.split("\n"));
for (const l of window.W5K.split("\n")) { const p = l.split("|"); [p[0], p[1], p[3]].forEach((s) => wordsOf(s).forEach((w) => DE.add(w))); [p[2], p[4]].forEach((s) => wordsOf(s).forEach((w) => OK.add(w))); }
for (const l of window.CTX.split("\n")) wordsOf(l.split("|")[1]).forEach((w) => OK.add(w));
for (const v of dict.values()) wordsOf(v).forEach((w) => OK.add(w));
wordsOf(lang).forEach((w) => OK.add(w));
const isDe = (w) => (DE.has(w) || /[äöß]/.test(w)) && !OK.has(w);
const leaks = new Map();
const look = (v, where) => { const g = wordsOf(v.replace(/data-(act|k|x|t|st|m|a|id|s)="[^"]*"/g, "").replace(/<[a-z/][^>]*?(>|$)/g, (t) => (t.match(/(data-en|title|placeholder|aria-label)="[^"]*/g) || []).join(" "))).filter(isDe); if (g.length) leaks.set(v.trim().slice(0, 160), [...new Set(g)].join(",") + " @" + where); };
for (const n of acorn.parse(code, { ecmaVersion: 2024 }).body[0].body) {
  const nm = n.id?.name ?? n.declarations?.map((d) => d.id.name).join(",") ?? "";
  walk.full(n, (x) => { if (x.type === "Literal" && typeof x.value === "string" && !/^[a-z0-9_.#-]+$/.test(x.value)) look(x.value, nm); if (x.type === "TemplateLiteral") x.quasis.forEach((q) => look(q.value.raw, nm)); });
}
look(head.replace(/<style>[\s\S]*?<\/style>/, "").replace(/<[^>]*>/g, " "), "page");
for (const [k, v] of leaks) problems.push(`German left (${v}): ${k.replace(/\n/g, "⏎")}`);
const unusedTexts = [...dict.keys()].filter((k) => !used.has(k));
if (process.env.SHOW) console.log("unused texts:", unusedTexts.length, unusedTexts.slice(0, 40));

fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
for (const f of cfg.files) fs.copyFileSync(path.join(dir, f), path.join(out, f));
let plat = read(path.join(root, "public", "play", "platform.js"));
for (const [a, b] of cfg.platform) { if (!plat.includes(a)) problems.push("platform.js text not found: " + a); plat = plat.split(a).join(b); }
fs.writeFileSync(path.join(out, "platform.js"), plat);
if (problems.length) { console.log(problems.join("\n")); console.log(problems.length + " problems"); process.exit(1); }
console.log(`Course "${id}" built into public/${id}/`);
