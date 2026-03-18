const CACHE_NAME = "masjid-dashboard-v1";
const ASSETS_TO_CACHE = [
  "/",
  "/tv",
  "/manifest.json",
  "/images/icon-192.png",
  "/images/icon-512.png",
  "/images/apple-touch-icon.png",
  "/images/donation-qr.png",
];

// Install Event
self.addEventListener("install", (event) => {
  // @ts-ignore
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  // @ts-ignore
  self.skipWaiting();
});

// Activate Event
self.addEventListener("activate", (event) => {
  // @ts-ignore
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  // @ts-ignore
  self.clients.claim();
});

// Fetch Event
self.addEventListener("fetch", (event) => {
  // @ts-ignore
  const { request } = event;
  const url = new URL(request.url);

  // For Aladhan API, use NetworkFirst
  if (url.origin === "https://api.aladhan.com") {
    // @ts-ignore
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clonedResponse = response.clone();
          caches.open("aladhan-api").then((cache) => {
            cache.put(request, clonedResponse);
          });
          return response;
        })
        .catch(() => {
          return caches.match(request);
        })
    );
    return;
  }

  // For static assets, use StaleWhileRevalidate OR CacheFirst
  // @ts-ignore
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(request);
    })
  );
});
