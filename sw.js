/* سيرفس وركر برستيج — الشبكة الأول دايماً.
   الفكرة: أي فتح للصفحة أو تحديث بيروح للشبكة (no-store) وبيحدّث الكاش،
   والكاش ما بيستخدمش إلا لو الشبكة وقعت. فمفيش نسخة قديمة بتفضل معلّقة. */
var CACHE = 'prestige-acc-v1';
var FALLBACK = 'index.html';

self.addEventListener('install', function (e) {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function saveCopy(req, res) {
  try {
    if (!res || !res.ok || res.type === 'opaque') return;
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copy); });
  } catch (e) {}
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (res) {
        saveCopy(req, res);
        return res;
      }).catch(function () {
        return caches.open(CACHE).then(function (c) {
          return c.match(req, { ignoreSearch: true }).then(function (hit) {
            return hit || c.match(new URL(FALLBACK, self.registration.scope).href);
          });
        }).then(function (hit) {
          return hit || new Response('مفيش نت ومفيش نسخة محفوظة.', {
            status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        });
      })
    );
    return;
  }

  e.respondWith(
    fetch(req, { cache: 'no-store' }).then(function (res) {
      saveCopy(req, res);
      return res;
    }).catch(function () {
      return caches.open(CACHE).then(function (c) {
        return c.match(req, { ignoreSearch: true });
      }).then(function (hit) { return hit || Response.error(); });
    })
  );
});
