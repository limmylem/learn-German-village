// Local test server: serves public/ and runs the real /api functions,
// with Polar (the shop) replaced by a fake.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as license from "../functions/api/license.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
export const log = { shop: [] };
const env = { POLAR_ORG_ID: "org-1", POLAR_BENEFIT_ID: "ben-1" };

const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  url = String(url instanceof Request ? url.url : url);
  if (/^https:\/\/(sandbox-)?api\.polar\.sh\//.test(url)) {
    // Same answers as Polar's own server (polarsource/polar: license_key/service.py)
    const f = JSON.parse(init.body);
    log.shop.push({ url, f });
    const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    const notFound = () => reply(404, { error: "ResourceNotFound", detail: "Not found" });
    if (f.key === "BUSY-KEY-1234") return reply(429, {});
    if (!f.organization_id) return reply(422, { detail: [] });
    const benefit = { "GOOD-KEY-1234": "ben-1", "FULL-KEY-1234": "ben-1", "FREE-KEY-1234": "ben-1", "OTHER-PRODUCT-KEY": "ben-2" }[f.key];
    if (f.organization_id !== "org-1" || !benefit) return notFound();
    const lk = { id: "lk-1", status: "granted", key: f.key, benefit_id: benefit, limit_activations: f.key === "FREE-KEY-1234" ? null : 3 };
    if (url.endsWith("/validate")) {
      if (f.benefit_id && f.benefit_id !== benefit) return notFound();
      if (f.activation_id && f.activation_id !== "inst-abc") return notFound();
      return reply(200, lk);
    }
    if (f.key === "FULL-KEY-1234") return reply(403, { error: "NotPermitted", detail: "License key activation limit already reached" });
    return reply(200, { id: "inst-abc", label: f.label, license_key: lk });
  }
  return realFetch(url, init);
};

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".css": "text/css" };
export function start(port = 8788) {
  const srv = http.createServer(async (req, res) => {
    const u = new URL(req.url, "http://x");
    const mod = { "/api/license": license }[u.pathname];
    if (mod) {
      let body = "";
      for await (const c of req) body += c;
      const request = new Request("http://x" + req.url, { method: req.method, headers: req.headers, body: req.method === "POST" ? body : undefined });
      const r = await (req.method === "POST" ? mod.onRequestPost : mod.onRequest)({ request, env });
      res.writeHead(r.status, Object.fromEntries(r.headers));
      return res.end(await r.text());
    }
    let p = path.join(root, decodeURIComponent(u.pathname));
    if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
    if (!fs.existsSync(p)) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  });
  return new Promise((r) => srv.listen(port, () => r(srv)));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) start().then(() => console.log("http://localhost:8788"));
