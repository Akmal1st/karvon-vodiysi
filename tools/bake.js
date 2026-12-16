/* Bino rasmlarini 3D modellardan pishiradi: node tools/bake.js
   art3d/bake.html ni brauzerda ochadi va natijani sprites/ papkasiga yozadi.
   Kerak: playwright va chromium. Sahifa ES modul, shuning uchun loyiha ildizi oddiy HTTP server orqali beriladi. */
const {chromium} = require("playwright"), fs = require("fs"), path = require("path"), http = require("http");
const root = path.join(__dirname, ".."), out = path.join(root, "sprites");
const types = {".html": "text/html", ".js": "text/javascript", ".json": "application/json"};
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, {"content-type": types[path.extname(f)] || "application/octet-stream"}); fs.createReadStream(f).pipe(r); });
srv.listen(0, async () => {
  const b = await chromium.launch({args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]}), p = await b.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => { if (m.type() == "error") errs.push(m.text()); });
  await p.goto(`http://localhost:${srv.address().port}/art3d/bake.html`); await p.waitForFunction(() => window.__bake, null, {timeout: 120000}).catch(e => { console.error(errs.join("\n")); process.exit(1); });
  const r = await p.evaluate(() => window.bakeAll()); if (errs.length) console.error(errs.join("\n"));
  fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out); const meta = {HD: r.HD, K: r.K, s: {}};
  const png = (f, d) => fs.writeFileSync(path.join(out, f), Buffer.from(d.split(",")[1], "base64"));
  for (const [id, v] of Object.entries(r.sprites)) { png(id + ".png", v.img); if (v.lit) png(id + "_lit.png", v.lit); meta.s[id] = v.lights; }
  fs.writeFileSync(path.join(out, "atlas.js"), "/* tools/bake.js yasagan: HD, K va har bir rasmning kechki nur nuqtalari */\nwindow.ATLAS3D=" + JSON.stringify(meta) + ";\n");
  console.log("HD", r.HD, "rasmlar", Object.keys(r.sprites).length); await b.close(); srv.close(); });
