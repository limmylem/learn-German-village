// Unit tests for the licence check (Polar is faked in server.mjs).
import assert from "node:assert/strict";
import { log } from "./server.mjs";
import * as license from "../functions/api/license.js";

const env = { POLAR_ORG_ID: "org-1", POLAR_BENEFIT_ID: "ben-1" };
const call = async (body, { e = env, method = "POST" } = {}) => {
  const request = new Request("http://x/api/license", { method, headers: { "content-type": "application/json" }, body: method === "POST" ? JSON.stringify(body) : undefined });
  const r = await (method === "POST" ? license.onRequestPost : license.onRequest)({ request, env: e });
  return { status: r.status, j: await r.json() };
};
let n = 0;
const t = async (name, f) => { await f(); n++; console.log("ok  " + name); };

await t("activate a good key", async () => {
  const r = await call({ key: "GOOD-KEY-1234" });
  assert.equal(r.status, 200); assert.deepEqual(r.j, { ok: true, instance: "inst-abc" });
  const l = log.shop.at(-1); assert.ok(l.url === "https://api.polar.sh/v1/customer-portal/license-keys/activate"); assert.match(l.f.label, /^web-/);
});
await t("malformed key is refused without asking the shop", async () => {
  const before = log.shop.length;
  assert.equal((await call({ key: "<script>" })).status, 400);
  assert.equal((await call({ key: "GOOD-KEY-1234", instance: "a b" })).status, 400);
  assert.equal((await call("nonsense")).status, 400);
  assert.equal(log.shop.length, before);
});
await t("unknown key", async () => { const r = await call({ key: "NOPE-KEY-1234" }); assert.equal(r.status, 403); assert.ok(!r.j.revoked); });
await t("key for another product is refused without using up a device", async () => {
  assert.equal((await call({ key: "OTHER-PRODUCT-KEY" })).status, 403);
  assert.ok(log.shop.at(-1).url.endsWith("/validate"));
});
await t("shop ids not set means nothing unlocks", async () => { assert.equal((await call({ key: "GOOD-KEY-1234" }, { e: {} })).j.ok, false); });
await t("benefit id not set means nothing unlocks", async () => { assert.equal((await call({ key: "OTHER-PRODUCT-KEY" }, { e: { POLAR_ORG_ID: "org-1" } })).j.ok, false); });
await t("activation limit reached", async () => { const r = await call({ key: "FULL-KEY-1234" }); assert.equal(r.status, 409); assert.match(r.j.msg, /Geräten/); });
await t("weekly re-check of an activated key", async () => {
  const r = await call({ key: "GOOD-KEY-1234", instance: "inst-abc" });
  assert.equal(r.j.ok, true); assert.ok(log.shop.at(-1).url.endsWith("/validate")); assert.equal(log.shop.at(-1).f.activation_id, "inst-abc");
});
await t("refunded key is revoked on re-check", async () => { assert.equal((await call({ key: "NOPE-KEY-1234", instance: "inst-abc" })).j.revoked, true); });
await t("removed device is revoked on re-check", async () => { assert.equal((await call({ key: "GOOD-KEY-1234", instance: "inst-old" })).j.revoked, true); });
await t("a busy or misconfigured shop never revokes a paid key", async () => {
  const r = await call({ key: "BUSY-KEY-1234", instance: "inst-abc" }); assert.equal(r.status, 502); assert.ok(!r.j.revoked);
  assert.ok(!(await call({ key: "GOOD-KEY-1234", instance: "inst-abc" }, { e: {} })).j.revoked);
});
await t("works when no device limit is set in the shop", async () => {
  const r = await call({ key: "FREE-KEY-1234" }); assert.equal(r.j.ok, true);
  assert.equal((await call({ key: "FREE-KEY-1234", instance: r.j.instance })).j.ok, true);
});
await t("sandbox switch uses the sandbox shop", async () => {
  await call({ key: "GOOD-KEY-1234" }, { e: { ...env, POLAR_SANDBOX: "1" } });
  assert.ok(log.shop.at(-1).url.startsWith("https://sandbox-api.polar.sh/"));
});
await t("GET is refused", async () => { assert.equal((await call(null, { method: "GET" })).status, 405); });
console.log(`\n${n} tests passed`);
