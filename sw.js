// Network first, so a new version shows up right away; the saved copy is for when there's no internet.
// tools/bundle.py fills in the version. Other apps share this address, so only this game's old copies are removed.
var CACHE = 'future-leaders-c22c090432';
var FILES = ['./', './world3d.js', './manifest.webmanifest', './icon-192.png', './trailer.jpg', './grownups.html'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('future-leaders-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (/\.mp4$/.test(e.request.url)) return; // the trailer plays from the internet; it's too big to keep
  if (e.request.method !== 'GET' || e.request.url.indexOf(self.registration.scope) !== 0) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () { return caches.open(CACHE).then(function (c) { return c.match(e.request, { ignoreSearch: true }).then(function (r) { return r || c.match('./'); }); }); }));
});
