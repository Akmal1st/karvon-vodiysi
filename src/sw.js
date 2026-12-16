/* build.py yasaydi: sw.js ni qo'lda o'zgartirmang, src/sw.js ni o'zgartiring */
const V = "__VERSION__", FILES = __FILES__, FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k != V && k != "fonts").map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method != "GET") return;
  // shriftlar: keshdan, orqada yangilanadi
  if (FONTS.test(r.url)) return e.respondWith(caches.open("fonts").then(c => c.match(r).then(hit => {
    const net = fetch(r).then(res => { c.put(r, res.clone()); return res }).catch(() => hit);
    return hit || net;
  })));
  if (new URL(r.url).origin != location.origin) return;
  // sahifa: internet bo'lsa yangisi, bo'lmasa keshdagisi
  if (r.mode == "navigate") return e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(k => k.put("./", c)); return res }).catch(() => caches.match("./", {ignoreSearch: true})));
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(hit => hit || fetch(r)));
});
