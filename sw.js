// Guarda solo la "cáscara" (esta página, el ícono y el link) para que abra rápido.
// Los datos siempre vienen de la app de Google, nunca se guardan acá.
const CACHE = "cares-v2";
const ARCHIVOS = ["./", "index.html", "link.js", "manifest.webmanifest", "icono-192.png", "icono-512.png", "icono-512-maskable.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Primero internet (así un cambio en link.js se toma enseguida); si no hay señal, lo guardado.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
