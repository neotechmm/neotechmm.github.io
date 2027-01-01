/* NeoTech Computer PWA service worker.
   Strategy:
   - Navigations / index.html: network-first (site updates show immediately),
     cached copy only as offline fallback.
   - Same-origin static assets (icons, manifest): stale-while-revalidate.
   - Never cache: speed-test file (would corrupt speed results),
     downloads, cross-origin requests, non-GET requests. */
const CACHE = 'neotech-pwa-v27';
const CORE = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './games.html', './games.webmanifest', './assets/neotech-new-year-2027-poster.png',
  './icons/games-icon-192.png', './icons/games-icon-512.png',
  './icons/games-icon-maskable-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(CORE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('speed-test')) return;
  if (/\.(exe|msi|zip|rar|7z|apk|dmg|pkg|iso|ttf|otf)$/i.test(url.pathname)) return;

  const isNavigation = req.mode === 'navigate' ||
    url.pathname === '/' || url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/games.html');
  /* Cache each page under its own key so games.html never overwrites the
     homepage offline copy (and vice versa). */
  const navKey = url.pathname.endsWith('/games.html') ? './games.html' : './index.html';

  /* NeoTech AI must update immediately: never serve a stale ai-agent.js
     (ignoreSearch cache matching previously hid Logo/doll updates). */
  const isAiAsset = url.pathname.endsWith('/ai-agent.js') ||
    url.pathname.endsWith('/ai.html');
  if (isAiAsset) {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  if (isNavigation) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(navKey, copy));
          return res;
        })
        .catch(() => caches.match(navKey, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
