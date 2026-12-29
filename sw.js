// Offline-capable PWA Service Worker for 24H 街角微光便利店
const CACHE_NAME = 'midnight-konbini-v39';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './styles/main.css?v=39',
  './js/app.js?v=39',
  './js/data.js?v=39',
  './js/storage.js?v=39',
  './js/audio.js?v=39',
  './js/scene.js?v=39',
  './js/receipt.js?v=39',
  './js/night.js?v=39',
  './js/cat.js?v=39',
  './js/extras-ui.js?v=39',
  './js/delivery.js?v=39',
  './js/simmer.js?v=39',
  './js/weekly.js?v=39',
  './js/sandbox.js?v=39',
  './js/sandbox-ui.js?v=39',
  './js/oneclick.js?v=39',
  './js/activities-ui.js?v=39'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('midnight-konbini-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always hit the network and refresh the cache; resolves with the response
  const fromNetwork = fetch(request).then((response) => {
    if (response && response.ok && response.type === 'basic') {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {}));
    }
    return response;
  });

  // Versioned assets (?v=NN): serve the cache instantly and revalidate in the background.
  // A version bump changes the URL, so a new release is never masked by an old copy.
  if (url.searchParams.has('v')) {
    event.waitUntil(fromNetwork.catch(() => {}));
    event.respondWith(caches.match(request).then((cached) => cached || fromNetwork));
    return;
  }

  // Everything else (the page itself, icons): network-first so releases land immediately,
  // with the cache keeping the shop playable offline.
  event.respondWith(
    fromNetwork.catch(async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      return (request.mode === 'navigate' && (await caches.match('./index.html'))) || Response.error();
    })
  );
});
