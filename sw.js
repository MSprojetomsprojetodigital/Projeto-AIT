// Service worker: busca a versão nova primeiro (rede) e usa o cache só quando estiver offline.
const CACHE_NAME = 'ait-simulado-v19';
const ASSETS = ['/', '/index.html', '/manifest.json', '/placas.js', '/leis.js', '/recuperar.js', '/questoes.js', '/assistente.js', '/apostila.js', '/aula.js', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/capa-abertura.jpg', '/professor-obras.jpg', '/rodinha.jpg', '/rodinha-avatar.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const sameOrigin = new URL(e.request.url).origin === self.location.origin;
  if (!sameOrigin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('/index.html')))
  );
});
