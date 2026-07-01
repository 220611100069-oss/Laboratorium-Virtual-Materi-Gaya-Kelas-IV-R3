const CACHE_NAME = 'labvir-v3';
const ASSETS_TO_CACHE = [
  './',
  'index.html',
  'cover.html',
  'materi.html',
  'profil.html',
  'simulasi.html',
  'simulasi-arah.html',
  'simulasi-bentuk.html',
  'simulasi-gerak.html',
  'simulasi-gesek.html',
  'simulasi-gravitasi.html',
  'simulasi-magnet.html',
  'simulasi-otot.html',
  'simulasi-pegas.html',
  'style.css',
  'style-materi.css',
  'style-profil.css',
  'style-simulasi.css',
  'music.js',
  'simulasi-gesek.js',
  'simulasi-gravitasi.js',
  'simulasi-magnet.js',
  'simulasi-otot.js',
  'simulasi-pegas.js',
  'manifest.json',
  'register-sw.js',
  'asset/icon-192.png',
  'asset/icon-512.png',
  'asset/BacksoundVL.mp3',
  'asset/Education.mp3',
  'asset/aspal3.png',
  'asset/backgroundindex.jpg',
  'asset/backgroundvl.jpg',
  'asset/balon.gif',
  'asset/fotofriss.jpg',
  'asset/jarum.png',
  'asset/karet.png',
  'asset/kertas.gif',
  'asset/magnet.png',
  'asset/manusia.png',
  'asset/manusialompat.png',
  'asset/meja.png',
  'asset/mobil.png',
  'asset/motor.png',
  'asset/paku.png',
  'asset/penghapus.png',
  'asset/peniti.png',
  'asset/pensil.png',
  'asset/plastisin.gif',
  'asset/pohon.png',
  'asset/tanah3.png',
  'asset/trampolin.png'
];

// Install Service Worker and cache all assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Caching all static assets...');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Service Worker and clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Intercept requests and serve from cache (Cache First strategy)
self.addEventListener('fetch', event => {
  // Only handle HTTP/HTTPS requests
  if (!(event.request.url.indexOf('http') === 0)) return;

  const url = new URL(event.request.url);
  // BYPASS CACHE UNTUK LIVE SERVER (LOCALHOST / 127.0.0.1 / PORT 8000)
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.port === '8000') {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // Return cached response if found
        if (cachedResponse) {
          return cachedResponse;
        }

        // Otherwise, fetch from network
        return fetch(event.request).then(response => {
          // Check if response is valid
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone response to put a copy in cache
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });

          return response;
        });
      })
  );
});
