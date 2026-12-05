/* E-map Quy hoạch TP.HCM · Bản quyền © Phòng Đầu tư · Công ty Cổ phần Đầu tư Betrimex. Cấm sao chép, tải về, sử dụng lại. Liên hệ: ptda@btmi.com.vn */
/* Service worker – E-map Quy hoạch TP.HCM
   - Trang (index.html): lấy mạng trước, mất mạng thì dùng bản đã lưu
   - Dữ liệu, ảnh, bản vẽ, thư viện bản đồ, phông chữ: dùng bản đã lưu, cập nhật ngầm
   - Ô bản đồ nền (CARTO): lưu theo đường dẫn, bỏ qua tên máy chủ con a/b/c/d */
const V = 'v11';
const SHELL = 'shell-' + V, RT = 'rt-' + V, TILES = 'tiles-v1';
const CORE = ['./', 'index.html', 'gis/wards.geojson', 'gis/zones.geojson', 'gis/city.geojson', 'gis/provinces.geojson',
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => ![SHELL, RT, TILES].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const tileKey = u => {
  const x = new URL(u);
  if (/cartocdn\.com$/.test(x.hostname) && /\.(mvt|pbf)$/.test(x.pathname)) return 'https://tiles.local' + x.pathname;
  return null;
};
const CDN = /(cartocdn\.com|jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com|openfreemap\.org)$/;

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  const tk = tileKey(r.url);
  if (tk) {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(tk);
      if (hit) return hit;
      try { const res = await fetch(r); if (res.ok) c.put(tk, res.clone()); return res; }
      catch (err) { return new Response('', { status: 504 }); }
    }));
    return;
  }
  const isPage = url.origin === location.origin && (r.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html'));
  if (isPage) {
    e.respondWith(fetch(r).then(res => { const cl = res.clone(); caches.open(SHELL).then(c => c.put('index.html', cl)); return res; })
      .catch(() => caches.match('index.html')));
    return;
  }
  if (url.origin === location.origin && url.pathname.includes('/gis/')) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cl = res.clone(); caches.open(RT).then(c => c.put(r, cl)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || new Response('', { status: 504 }))));
    return;
  }
  if (url.origin === location.origin || CDN.test(url.hostname)) {
    e.respondWith(caches.match(r, { ignoreSearch: url.origin === location.origin }).then(m => {
      const net = fetch(r).then(res => {
        if (res.ok || res.type === 'opaque') { const cl = res.clone(); caches.open(RT).then(c => c.put(r, cl)); }
        return res;
      }).catch(() => m || new Response('', { status: 504 }));
      return m || net;
    }));
  }
});
