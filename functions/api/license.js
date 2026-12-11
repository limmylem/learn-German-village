// POST /api/license  {key}            -> activates the key on this device
// POST /api/license  {key, instance}  -> re-checks an activated key (e.g. after a refund it stops working)
// Answers {ok:true, instance} or {ok:false, msg, revoked?}.
import { json } from "../../lib/http.js";

const LS = "https://api.lemonsqueezy.com/v1/licenses/";

async function lemon(path, fields) {
  const r = await fetch(LS + path, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields),
  });
  let j = {};
  try { j = await r.json(); } catch {}
  return { status: r.status, j };
}

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false, msg: "Ungültige Anfrage." }, 400); }
  const key = typeof b?.key === "string" ? b.key.trim() : "";
  const instance = typeof b?.instance === "string" ? b.instance.trim() : "";
  if (!/^[A-Za-z0-9-]{8,80}$/.test(key) || (instance && !/^[A-Za-z0-9-]{1,80}$/.test(instance)))
    return json({ ok: false, msg: "Das sieht nicht wie ein Lizenzschlüssel aus." }, 400);

  let res;
  try {
    res = instance
      ? await lemon("validate", { license_key: key, instance_id: instance })
      : await lemon("activate", { license_key: key, instance_name: "web-" + crypto.randomUUID().slice(0, 8) });
  } catch {
    return json({ ok: false, msg: "Der Shop ist gerade nicht erreichbar. Versuch es später nochmal." }, 502);
  }
  const { status, j } = res;
  const lk = j.license_key || {};
  const meta = j.meta || {};
  const good = (instance ? j.valid : j.activated) === true && !j.error;
  const ours = String(meta.store_id) === String(env.LS_STORE_ID) && String(meta.product_id) === String(env.LS_PRODUCT_ID);
  const testOk = !lk.test_mode || env.ALLOW_TEST_KEYS === "1";

  if (!good || !ours || !testOk || lk.status === "disabled" || lk.status === "expired") {
    if (status >= 500) return json({ ok: false, msg: "Der Shop ist gerade nicht erreichbar. Versuch es später nochmal." }, 502);
    const limit = /activation limit/i.test(String(j.error || ""));
    return json({
      ok: false,
      // a key that answered but is no longer valid (refunded, disabled, wrong product) is revoked on the device
      revoked: !!instance && status < 500,
      msg: limit
        ? "Dieser Schlüssel ist schon auf zu vielen Geräten aktiv. Schreib uns, dann geben wir ihn frei."
        : "Dieser Schlüssel funktioniert nicht. Prüfe, ob du ihn ganz kopiert hast.",
    }, limit ? 409 : 403);
  }

  return json({ ok: true, instance: instance || j.instance?.id });
}

export const onRequest = () => json({ ok: false, msg: "POST only" }, 405);
