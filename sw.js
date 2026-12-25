// Offline support: cache the whole app on install and serve it from the cache.
// Change VERSION whenever a file changes, so installed copies pick up the update.
const VERSION = 'parley-4206c7ab';
const PREFIX = 'parley-';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'css/app.css',
  'fonts/bricolage-grotesque-latin-wght-normal.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/icon.svg',
  'js/app.js',
  'js/cards.js',
  'js/claude.js',
  'js/coach.js',
  'js/common.js',
  'js/course.js',
  'js/dates.js',
  'js/drills.js',
  'js/es-a.js',
  'js/es-b.js',
  'js/es-c.js',
  'js/es-myp.js',
  'js/es-tests.js',
  'js/format.js',
  'js/icons.js',
  'js/ladder.js',
  'js/levels.js',
  'js/marking.js',
  'js/myp.js',
  'js/packs.js',
  'js/run.js',
  'js/scenes.js',
  'js/speech.js',
  'js/spotting.js',
  'js/steps.js',
  'js/store.js',
  'js/studio.js',
  'js/tenses.js',
  'js/tour.js',
  'js/tutor.js',
  'js/ui.js',
  'js/verbs.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// Other apps can share this origin, so only clear this app's own old caches.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = request.mode === 'navigate' ? await cache.match('index.html') : await cache.match(request, { ignoreSearch: true });
    return hit || fetch(request);
  })());
});
