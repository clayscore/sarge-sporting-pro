// Forwards this old address to the main one, with or without a signal.
// Only this address's own old cache is cleared: the main app's caches share
// the same site and must be left alone.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('clayscore2-')).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') event.respondWith(Response.redirect('/', 302));
});
