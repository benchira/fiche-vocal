// Service worker minimal : réseau d'abord (les mises à jour arrivent tout de suite), cache si hors ligne.
// Les appels aux API (autres domaines) ne sont jamais interceptés ni mis en cache.
const CACHE = 'fiche-vocale-v2';
const FICHIERS = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((noms) => Promise.all(noms.filter((n) => n.startsWith('fiche-vocale-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request)
    .then((reponse) => {
      if (reponse.ok) {
        const copie = reponse.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copie)));
      }
      return reponse;
    })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
