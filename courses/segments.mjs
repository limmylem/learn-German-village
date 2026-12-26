// Splits the text inside the game's code into visible pieces, so a course can swap each piece for its own language.
const ATTR = /\b(placeholder|title|aria-label|data-l|alt)="([^"]*)"/g;
const letters = /\p{L}{2,}/u;
export function pieces(raw, st) {
  // returns [{type:"text"|"raw", v}] ; st.tag says whether we are inside <...>
  const out = [];
  let rest = raw;
  const text = (v) => out.push({ type: letters.test(v) ? "text" : "raw", v });
  const tag = (v) => {
    let last = 0, m;
    ATTR.lastIndex = 0;
    while ((m = ATTR.exec(v))) {
      const a = m.index + m[1].length + 2;
      out.push({ type: "raw", v: v.slice(last, a) });
      text(m[2]);
      last = a + m[2].length;
    }
    out.push({ type: "raw", v: v.slice(last) });
  };
  while (rest) {
    if (st.tag) {
      const e = rest.indexOf(">");
      if (e < 0) { tag(rest); break; }
      tag(rest.slice(0, e + 1)); rest = rest.slice(e + 1); st.tag = false;
    } else {
      const m = rest.match(/<(?=[a-zA-Z\/])/);
      if (!m) { text(rest); break; }
      if (m.index) text(rest.slice(0, m.index));
      rest = rest.slice(m.index); st.tag = true;
    }
  }
  return out;
}
