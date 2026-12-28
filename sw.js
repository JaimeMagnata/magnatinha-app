// Guarda a "casca" do app pra abrir rápido. As mensagens sempre vão direto pela internet.
const CACHE = "magnatinha-v1";
const ARQUIVOS = ["./", "index.html", "manifest.json", "icone-180.png", "icone-192.png", "icone-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;            // ntfy.sh: nunca do cache
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
