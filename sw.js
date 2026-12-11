/* Guarda el programa (y el control del celular) para que funcionen sin internet.
   Al subir una versión nueva, cambiá el número de VERSION. */
const VERSION = 'acto-rfa-v19';
const VIDEOS_CACHE = 'acto-rfa-videos-v1';
const FONDOS = ["./fondos/a1_01.jpg", "./fondos/a1_02.jpg", "./fondos/a1_03.jpg", "./fondos/a1_04.jpg", "./fondos/a1_05.jpg", "./fondos/a1_06.jpg", "./fondos/a1_07.jpg", "./fondos/a1_08.jpg", "./fondos/a1_09.jpg", "./fondos/a1_10.jpg", "./fondos/a1_11.jpg", "./fondos/a1_12.jpg", "./fondos/a1_13.jpg", "./fondos/a1_14.jpg", "./fondos/a1_15.jpg", "./fondos/a1_16.jpg", "./fondos/a1_17.jpg", "./fondos/a1_18.jpg", "./fondos/a1_19.jpg", "./fondos/a1_20.jpg", "./fondos/a1_21.jpg", "./fondos/a1_22.jpg", "./fondos/a1_23.jpg", "./fondos/a1_24.jpg", "./fondos/a1_25.jpg", "./fondos/a1_26.jpg", "./fondos/a1_27.jpg", "./fondos/a1_28.jpg", "./fondos/a1_29.jpg", "./fondos/a1_30.jpg", "./fondos/a1_31.jpg", "./fondos/a1_32.jpg", "./fondos/a1_33.jpg", "./fondos/a1_34.jpg", "./fondos/a1_35.jpg", "./fondos/a1_36.jpg", "./fondos/a1_37.jpg", "./fondos/a1_38.jpg", "./fondos/a1_39.jpg", "./fondos/a1_40.jpg", "./fondos/a1_41.jpg", "./fondos/a1_42.jpg", "./fondos/a1_43.jpg", "./fondos/a1_44.jpg", "./fondos/a1_45.jpg", "./fondos/a1_46.jpg", "./fondos/a1_47.jpg", "./fondos/a1_48.jpg", "./fondos/a1_49.jpg", "./fondos/a1_50.jpg", "./fondos/a1_51.jpg", "./fondos/a1_52.jpg", "./fondos/a1_53.jpg", "./fondos/a1_54.jpg", "./fondos/a1_55.jpg", "./fondos/a1_56.jpg", "./fondos/a1_57.jpg", "./fondos/a1_58.jpg", "./fondos/a1_59.jpg", "./fondos/a1_60.jpg", "./fondos/a1_61.jpg", "./fondos/a1_62.jpg", "./fondos/a1_63.jpg", "./fondos/a1_64.jpg", "./fondos/a2_01.jpg", "./fondos/a2_02.jpg", "./fondos/a2_03.jpg", "./fondos/a2_04.jpg", "./fondos/a2_05.jpg", "./fondos/a2_06.jpg", "./fondos/a2_07.jpg", "./fondos/a2_08.jpg", "./fondos/a2_09.jpg", "./fondos/a2_10.jpg", "./fondos/a2_11.jpg", "./fondos/a2_12.jpg", "./fondos/a2_13.jpg", "./fondos/a2_14.jpg", "./fondos/a2_15.jpg", "./fondos/a2_16.jpg", "./fondos/a2_17.jpg", "./fondos/a2_18.jpg", "./fondos/a2_19.jpg", "./fondos/a2_20.jpg", "./fondos/a2_21.jpg", "./fondos/a2_22.jpg", "./fondos/a2_23.jpg", "./fondos/a2_24.jpg", "./fondos/a2_25.jpg", "./fondos/a2_26.jpg", "./fondos/a2_27.jpg", "./fondos/a2_28.jpg", "./fondos/a2_29.jpg", "./fondos/a2_30.jpg", "./fondos/a2_31.jpg", "./fondos/a2_32.jpg", "./fondos/a2_33.jpg", "./fondos/a2_34.jpg", "./fondos/a2_35.jpg", "./fondos/a2_36.jpg", "./fondos/a2_37.jpg", "./fondos/a2_38.jpg", "./fondos/a2_39.jpg", "./fondos/a2_40.jpg", "./fondos/a2_41.jpg", "./fondos/a2_42.jpg", "./fondos/a2_43.jpg", "./fondos/a2_44.jpg", "./fondos/a2_45.jpg", "./fondos/a2_46.jpg", "./fondos/a2_47.jpg", "./fondos/a2_48.jpg", "./fondos/a2_49.jpg", "./fondos/a2_50.jpg", "./fondos/a2_51.jpg", "./fondos/a2_52.jpg", "./fondos/a2_53.jpg", "./fondos/a2_54.jpg", "./fondos/a2_55.jpg", "./fondos/a2_56.jpg", "./fondos/a2_57.jpg", "./fondos/a2_58.jpg", "./fondos/a2_59.jpg", "./fondos/a2_60.jpg", "./fondos/a2_61.jpg", "./fondos/a2_62.jpg", "./fondos/a2_63.jpg", "./fondos/a2_64.jpg", "./fondos/a2_65.jpg", "./fondos/a2_66.jpg", "./fondos/a2_67.jpg", "./fondos/a2_68.jpg", "./fondos/a2_69.jpg", "./fondos/a2_70.jpg", "./fondos/a2_71.jpg", "./fondos/a2_72.jpg", "./fondos/a2_73.jpg", "./fondos/a2_74.jpg", "./fondos/a2_75.jpg", "./fondos/a2_76.jpg", "./fondos/a2_77.jpg", "./fondos/a2_78.jpg", "./fondos/a2_79.jpg", "./fondos/a2_80.jpg", "./fondos/a2_81.jpg"];
const ARCHIVOS = ['./', './index.html', './control.html', './manifest.webmanifest', './control.webmanifest', './icon-192.png', './icon-512.png', ...FONDOS];
const VIDEOS = ['./videos/emocional-acto-1.mp4', './videos/emocional-acto-2.mp4'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(ARCHIVOS.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== VIDEOS_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Descarga los videos de egresados en segundo plano (una sola vez). */
let bajando = false;
async function guardarVideos(client) {
  if (bajando) return; bajando = true;
  const c = await caches.open(VIDEOS_CACHE);
  let listos = 0;
  for (const u of VIDEOS) {
    const url = new URL(u, self.registration.scope).href;
    if (await c.match(url)) { listos++; continue; }
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (r.ok && r.status === 200) { await c.put(url, r); listos++; }
    } catch (e) {}
  }
  bajando = false;
  const all = await self.clients.matchAll();
  all.forEach(cl => cl.postMessage({ t: 'videos', listos, total: VIDEOS.length }));
}
self.addEventListener('message', e => { if (e.data && e.data.t === 'guardar-videos') e.waitUntil(guardarVideos()); });

/* Responde los videos guardados por partes (Range), como lo pide el reproductor. */
async function videoDesdeCache(req) {
  const c = await caches.open(VIDEOS_CACHE);
  const url = req.url.split('#')[0].split('?')[0];
  const hit = await c.match(url);
  if (!hit) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return hit;
  const blob = await hit.blob(), size = blob.size;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? parseInt(m[1], 10) : 0, end = m[2] ? parseInt(m[2], 10) : size - 1;
  if (!m[1] && m[2]) { start = size - parseInt(m[2], 10); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(blob.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/videos/')) { e.respondWith(videoDesdeCache(e.request).catch(() => fetch(e.request))); return; }
  if (url.pathname.includes('/fondos/')) { // las fotos de fondo no cambian: primero la copia guardada
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); } return n; })));
    return;
  }
  // Primero intenta la red (para tener siempre lo último) y si no hay internet usa la copia guardada.
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(k => k.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match(url.pathname.endsWith('control.html') ? './control.html' : './index.html')))
  );
});
