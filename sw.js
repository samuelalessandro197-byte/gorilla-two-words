const CACHE_NAME = 'gorilla-two-words-v2';
const ARQUIVOS = ['./', './index.html', './mapa.glb', './monke.glb', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ARQUIVOS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
