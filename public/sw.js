const CACHE_NAME = 'fahad-portfolio-v1';
const IMAGE_CACHE = 'fahad-portfolio-images-v1';

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/projects/briosolve.png',
  '/projects/briosolve-preview.jpg',
  '/projects/VeloceGaming.png',
  '/projects/veloce-preview.jpg',
  '/projects/JeevayurmitcianAyurvedicWellness.png',
  '/projects/jeevayur-preview.jpg',
  '/projects/OLX.png',
  '/projects/olx-preview.jpg',
  '/side-projects/meetspace/meetspace-room.png',
  '/side-projects/meetspace/meetspace-join.jpg',
  '/side-projects/livechat/livechat-room.png',
  '/side-projects/livechat/livechat-join.png',
  '/side-projects/blog/blog-feed.jpg',
  '/side-projects/blog/blog-login.png',
  '/side-projects/blog/blog-signup.png',
  '/side-projects/todo/todo-app.png',
  '/side-projects/tictactoe/tictactoe-win.png',
  '/side-projects/tictactoe/tictactoe-start.png',
  '/side-projects/tictactoe/tictactoe-draw.png',
  '/about/brototype.jpg',
  '/about/coding-at-night-stockcake.jpg',
  '/about/MERN.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== IMAGE_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isImage =
    request.destination === 'image' ||
    /\.(png|jpg|jpeg|webp|svg|gif|ico)$/i.test(url.pathname);

  if (isImage) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) =>
        cache.match(request).then(
          (cached) =>
            cached ||
            fetch(request).then((response) => {
              if (response.ok) cache.put(request, response.clone());
              return response;
            })
        )
      )
    );
    return;
  }

  if (request.mode === 'navigate' || url.origin === self.location.origin) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
  }
});
