// Service worker mínimo: permite instalar la web como app y abrirla sin conexión.
// No guarda datos de nadie: solo una copia de los archivos de la propia web.
const CACHE = 'andres-rojas-v5';
const BASE = ['/', '/manifest.webmanifest', '/img/andres-perfil.jpg', '/img/simbolo.png', '/icons/icon-192.png', '/fonts/roboto-latin.woff2', '/fonts/jakarta-latin.woff2'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Solo archivos de esta misma web; WhatsApp, fuentes y demás van directo a la red.
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Páginas: primero la red (para ver siempre lo último) y, sin conexión, la copia.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/')));
    return;
  }
  // Archivos sin huella en el nombre (foto, og.jpg, iconos): primero la red, para que una foto nueva
  // con el mismo nombre se vea; sin conexión, la copia.
  if (!url.pathname.startsWith('/assets/')) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  // /assets/ (nombre con huella, nunca cambia): la copia si existe; si no, la red, y se guarda.
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
    )
  );
});
