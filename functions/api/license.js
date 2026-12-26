// POST /api/license  {key}            -> activates the key on this device
// POST /api/license  {key, instance}  -> re-checks an activated key (e.g. after a refund it stops working)
// Answers {ok:true, instance} or {ok:false, msg, revoked?}.
// Shop: Polar (polar.sh). These two endpoints need no secret token, only the organization ID.
import { json } from "../../lib/http.js";

const NO_LIMIT = "no-limit"; // stored as the instance when the shop sets no device limit

async function polar(env, path, fields) {
  const base = env.POLAR_SANDBOX === "1" ? "https://sandbox-api.polar.sh" : "https://api.polar.sh";
  const r = await fetch(base + "/v1/customer-portal/license-keys/" + path, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ organization_id: env.POLAR_ORG_ID, ...fields }),
  });
  let j = {};
  try { j = await r.json(); } catch {}
  return { status: r.status, j: j || {} };
}

const shopDown = () => json({ ok: false, msg: "Der Shop ist gerade nicht erreichbar. Versuch es später nochmal." }, 502);
const badKey = (revoked) => json({ ok: false, revoked, msg: "Dieser Schlüssel funktioniert nicht. Prüfe, ob du ihn ganz kopiert hast." }, 403);

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false, msg: "Ungültige Anfrage." }, 400); }
  const key = typeof b?.key === "string" ? b.key.trim() : "";
  const instance = typeof b?.instance === "string" ? b.instance.trim() : "";
  if (!/^[A-Za-z0-9_-]{8,80}$/.test(key) || (instance && !/^[A-Za-z0-9-]{1,80}$/.test(instance)))
    return json({ ok: false, msg: "Das sieht nicht wie ein Lizenzschlüssel aus." }, 400);

  try {
    // Checked first, so a key for another product never uses up one of its devices.
    const v = await polar(env, "validate", {
      key,
      benefit_id: env.POLAR_BENEFIT_ID,
      ...(instance && instance !== NO_LIMIT ? { activation_id: instance } : {}),
    });
    // 404 is the shop's "no": unknown, refunded, disabled, other product or device removed.
    // Anything else (rate limit, wrong setup, outage) must not lock out someone who paid.
    if (v.status === 404) return badKey(!!instance);
    if (v.status !== 200 || v.j.status !== "granted" || v.j.benefit_id !== env.POLAR_BENEFIT_ID) return shopDown();
    if (instance) return json({ ok: true, instance });
    if (!v.j.limit_activations) return json({ ok: true, instance: NO_LIMIT });

    const a = await polar(env, "activate", { key, label: "web-" + crypto.randomUUID().slice(0, 8) });
    if (a.status === 403)
      return json({ ok: false, msg: "Dieser Schlüssel ist schon auf zu vielen Geräten aktiv. Schreib uns, dann geben wir ihn frei." }, 409);
    if (a.status !== 200 || !a.j.id) return shopDown();
    return json({ ok: true, instance: a.j.id });
  } catch { return shopDown(); }
}

export const onRequest = () => json({ ok: false, msg: "POST only" }, 405);
