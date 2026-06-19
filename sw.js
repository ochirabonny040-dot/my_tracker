const CACHE_NAME = 'v1-tracker-cache';
const ASSETS = [
  'index.html',
  'manifest.json'
];

// Installs cache configuration parameters
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Controls fetch processing pipelines for offline data retrieval
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});