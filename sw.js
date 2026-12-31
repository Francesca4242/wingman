// Lets the game install as an app. Everything is downloaded once, bird calls included, so it works offline.
// With a connection it always asks for the newest files first. If you add a file, add it to this list.
const STORE = 'wingman-9';
const FILES = ['./', 'style.css', 'app.js', 'birds-art.js', 'cases.js', 'clubs.js', 'party.js', 'game.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const CALLS = 'cormorant1 curlew1 fulmar1 godwit1 grouse1 macaw1 roadrunner1 tern1 toucan1 adelie1 adelie2 albatross1 barnowl1 booby1 bowerbird1 bowerbird2 emperor1 emperor2 emu1 flamingo1 flamingo2 gentoo1 gentoo2 grebe1 hornbill1 jackdaw1 jackdaw2 kingfisher1 kingfisher2 longtail1 longtail2 lyrebird1 lyrebird2 manakin1 mandarin1 puffin1 robin1 robin2 swift1 warbler1 warbler2'.split(' ').map(x => `calls/${x}.mp3`);
const plain = r => { const u = new URL(r.url); return u.origin === location.origin ? u.origin + u.pathname.replace(/index\.html$/, '') : r.url; };
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(STORE).then(async c => { await c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))); await Promise.allSettled(CALLS.map(f => c.add(f))); }));
});
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== STORE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const keep = (req, r) => { if (r.ok && r.status === 200) { const copy = r.clone(); return caches.open(STORE).then(c => c.put(plain(req), copy)).then(() => r); } return r; };
// Audio players ask for part of a file, so cut the saved copy to fit.
async function sound(req) {
  const hit = await caches.match(plain(req)); if (!hit) return fetch(req);
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || ''); if (!m) return hit;
  const b = await hit.arrayBuffer(), from = +m[1], to = m[2] ? Math.min(+m[2], b.byteLength - 1) : b.byteLength - 1;
  return new Response(b.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': to - from + 1, 'Content-Range': `bytes ${from}-${to}/${b.byteLength}` } });
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(caches.match(q.url).then(r => r || fetch(q).then(r => keep(q, r))));
  if (u.origin !== location.origin) return;
  if (u.pathname.endsWith('.mp3')) return e.respondWith(sound(q));
  e.respondWith(fetch(q, { cache: 'no-cache' }).then(r => keep(q, r)).catch(() => caches.match(plain(q)).then(r => r || Response.error())));
});
