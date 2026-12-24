// Red primero y sin caché del navegador: siempre trae la versión más nueva; sin internet usa la copia guardada.
const CACHE = 'canto-v96';
const VOSK = 'canto-vosk-1'; // el modelo de voz (34 MB) se guarda aparte y no se vuelve a descargar
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== VOSK).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const same = new URL(req.url).origin === location.origin;
  if (!same) return;
  if (new URL(req.url).pathname.match(/\/(vosk|lib|voz)\//)) {
    e.respondWith(caches.open(VOSK).then(c => c.match(req.url).then(hit => hit || fetch(req.url).then(r => { if (r.ok) c.put(req.url, r.clone()); return r; }))));
    return;
  }
  e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
});

self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(x => 'focus' in x); if (c) return c.focus(); return self.clients.openWindow('./'); })); });
