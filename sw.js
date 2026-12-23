// Responde pelo cache e atualiza em segundo plano: o que você publicar aparece na abertura seguinte.
const PREFIXO = 'juridiques-';
const CACHE = `${PREFIXO}v3`;
const ARQUIVOS = ['./', './index.html', './style.css', './app.js', './materias.js', './estudo.js', './palavras.json', './palavras.js',
  './manifest.json', './icon.svg', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Só apaga caches antigos deste app: outros projetos dividem o mesmo usuario.github.io.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  const daRede = fetch(request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(request.url.split(/[?#]/)[0], r.clone());
    return r;
  });
  e.waitUntil(daRede.catch(() => {}));
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(request, { ignoreSearch: true }))
    .then(salvo => salvo || daRede));
});
