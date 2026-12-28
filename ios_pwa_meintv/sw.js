const CACHE_NAME = "meintv-ios-pwa-v3.2.0";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./Alle_Sender_Clean.m3u",
  "./channels_fallback.js",
  "./lib/hls.min.js",
  "./posters/poster_spongebob.png",
  "./posters/poster_tom_jerry.png",
  "./posters/poster_kid_vs_kat.png",
  "./posters/poster_cosmo_wanda.png",
  "./posters/poster_lauras_stern.png",
  "./posters/poster_phineas_ferb.png",
  "./posters/poster_avatar.png",
  "./posters/poster_danny_phantom.png",
  "./posters/poster_wickie.png",
  "./posters/poster_biene_maja.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Externe Streams, EPG & Mediathek-APIs niemals durch den App-Cache abfangen
  if (url.origin !== self.location.origin) return;

  // HTML: Network-First fuer schnelle Updates, Offline-Fallback aus Cache
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Statische App-Assets (M3U, Poster, Icons, hls.js): Cache-First mit Hintergrund-Update
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      });
    })
  );
});
