/* SaltYourMap: legt die eigenen Dateien ab, damit die Rezepte auch ohne Netz aufgehen. Keine persönlichen Daten. */
const NAME = 'saltyourmap-14';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('saltyourmap-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  // Seiten zuerst aus dem Netz, damit Änderungen ankommen. Alles andere zuerst aus der Ablage.
  const netz = () => fetch(r).then(a => { if (a.ok) { const k = a.clone(); caches.open(NAME).then(c => c.put(r, k)); } return a; });
  e.respondWith(r.mode === 'navigate' ? netz().catch(() => caches.match(r, { ignoreSearch: true })) : caches.match(r).then(a => a || netz()));
});
