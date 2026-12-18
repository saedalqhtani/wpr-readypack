/* WPR NEXORA — Offline-First Desert-Plant Service Worker (Zero Tracking, Zero PII) */
const CACHE_NAME = "wpr-nexora-field-v1.2";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./field-app.html",
  "./aramco-digital.html",
  "./gcc-forms.html",
  "./worker-relief-cards.html",
  "./styles.css",
  "./tracks.css",
  "./app.js",
  "./aramco-digital.js",
  "./toolkit/ptw_validator.js",
  "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match("./field-app.html"));
    })
  );
});
