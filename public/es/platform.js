// Website stand-in for the Claude artifact features the game uses:
// voices -> the browser's own speech, microphone -> browser speech recognition,
// AI features -> off (the game uses its built-in checks), saving -> this browser.
(() => {
  const CFG = window.WW_CONFIG || {};
  const KEY = "ww_licence";
  let lic = null;
  try { lic = JSON.parse(localStorage.getItem(KEY) || "null"); } catch {}
  const store = () => { try { lic ? localStorage.setItem(KEY, JSON.stringify(lic)) : localStorage.removeItem(KEY); } catch {} };

  async function post(url, body) {
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    let j = {};
    try { j = await r.json(); } catch {}
    return { status: r.status, j };
  }

  async function activate(key) {
    const { j } = await post("/api/license", { key });
    if (!j.ok) return { ok: false, msg: j.msg };
    lic = { key, instance: j.instance, checked: Date.now() };
    store();
    return { ok: true };
  }

  // Once a week the key is checked again, so a refunded key stops working.
  async function recheck() {
    try {
      const { j } = await post("/api/license", { key: lic.key, instance: lic.instance });
      if (j.ok) { lic.checked = Date.now(); store(); }
      else if (j.revoked) { lic = null; store(); }
    } catch {}
  }
  if (lic && !(Date.now() - lic.checked < 7 * 864e5)) recheck();

  // The Spanish course is a free beta: nothing is for sale here.
  const unused = {
    free: Math.max(1, Math.min(10, +CFG.free || 1)),
    price: CFG.price || "$10",
    checkout: CFG.checkout || "#",
    ok: () => !!lic,
    activate,
  };

  function dictation() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    const on = { p: [], f: [], s: [] };
    const state = (s) => on.s.forEach((f) => f({ state: s }));
    let rec = null;
    return {
      onPartial: (f) => on.p.push(f),
      onFinal: (f) => on.f.push(f),
      onState: (f) => on.s.push(f),
      start: () => new Promise((resolve, reject) => {
        rec = new SR();
        rec.lang = "es-MX";
        rec.interimResults = true;
        rec.continuous = false;
        rec.onstart = () => { state("listening"); resolve(); };
        rec.onresult = (e) => {
          let fin = "", part = "";
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const r = e.results[i];
            if (r.isFinal) fin += r[0].transcript; else part += r[0].transcript;
          }
          if (part) on.p.forEach((f) => f({ text: part }));
          if (fin) on.f.forEach((f) => f({ text: fin.trim() }));
        };
        rec.onerror = (e) => {
          state("idle");
          reject({ code: e.error === "not-allowed" || e.error === "service-not-allowed" ? "not_granted" : "unavailable" });
        };
        rec.onend = () => { state("idle"); rec = null; };
        try { rec.start(); } catch { reject({ code: "unavailable" }); }
      }),
      stop: () => { try { rec && rec.stop(); } catch {} return Promise.resolve(); },
    };
  }

  window.claude = {
    use: async (name) => {
      if (name === "dictation") return dictation();
      if (name === "sample") throw { code: "not_granted" }; // no AI: costs nothing to run
      if (name === "tts") throw { code: "unavailable" }; // the game then uses the browser's voices
      return null; // no cloud saves or download helper: the game saves in this browser and downloads backups directly
    },
  };
})();
