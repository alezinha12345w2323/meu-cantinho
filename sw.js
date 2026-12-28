const CACHE = 'meu-cantinho-v46';
const SONS_CACHE = 'meu-cantinho-sons-v1'; // mude o número só se trocar algum áudio
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './my-melody.jpeg', './curiosidades.js', './ipe.js', './melody.js', './mais.js', './mais2.js', './pilula.js'];
const SONS = ['chuva','mar','floresta','vento','trovoes','telhado','janela','passaros','lareira','cafeteria','ventilador','branco'].map(n => `./${n}.mp3`);
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(Promise.all([
    caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(new Request(a, {cache: 'reload'}))))),
    caches.open(SONS_CACHE).then(c => Promise.allSettled(SONS.map(async a => (await c.match(a)) || c.add(new Request(a, {cache: 'reload'})))))
  ]));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('meu-cantinho') && k !== CACHE && k !== SONS_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Sons: primeiro o que já está guardado, para não baixar de novo a cada uso.
  if (url.pathname.endsWith('.mp3')) {
    e.respondWith(caches.open(SONS_CACHE).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => {
      if (r.status === 200) e.waitUntil(c.put(e.request, r.clone()));
      return r;
    })));
    return;
  }
  // Resto: rede primeiro (para receber atualizações); cache quando estiver sem internet.
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
