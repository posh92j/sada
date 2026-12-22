// Keeps the last seen version of the game, so it opens without a connection.
const CACHE = 'sada-c81a33cb92', HOME = new URL('./', self.location).pathname, FILES = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('sada-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const { request: r } = e;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  // The page itself comes fresh when there is a connection, everything else from the cache.
  const page = r.mode === 'navigate' && [HOME, `${HOME}index.html`].includes(new URL(r.url).pathname), kept = () => caches.match(page ? './' : r, { ignoreSearch: true });
  e.respondWith(page ? fetch(r).then((a) => { if (a.ok) { const b = a.clone(); caches.open(CACHE).then((c) => c.put('./', b)); } return a; }).catch(kept) : kept().then((a) => a || fetch(r)));
});
