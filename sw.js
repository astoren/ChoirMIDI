// ChoirMIDI – gjør appen tilgjengelig uten nett. Øk VERSION når filene endres.
const VERSION = 'choirmidi-v18';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'vendor/Midi.js', 'vendor/fonts/fonts.css',
  'vendor/fonts/inter-latin-400-normal.woff2', 'vendor/fonts/inter-latin-500-normal.woff2',
  'vendor/fonts/inter-latin-600-normal.woff2', 'vendor/fonts/inter-latin-800-normal.woff2',
  'vendor/fonts/gelasio-latin-400-normal.woff2', 'vendor/fonts/arimo-latin-700-normal.woff2',
  'vendor/phosphor/regular/style.css', 'vendor/phosphor/regular/Phosphor.woff2',
  'vendor/phosphor/fill/style.css', 'vendor/phosphor/fill/Phosphor-Fill.woff2',
  'demo/lotti-crucifixus-a-8.mid', 'demo/syng-hjerte.bin', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Nett først (så nye versjoner kommer fram), lagret kopi når du er uten nett.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
