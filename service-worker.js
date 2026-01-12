const cacheName = "maxion-pms-v1";
const filesToCache = [
  "index.html",
  "style.css",
  "app.js",
  "logo.png",
  "manifest.json"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(cacheName).then(function(cache){
      return cache.addAll(filesToCache);
    })
  );
});

self.addEventListener("fetch", function(e){
  e.respondWith(
    caches.match(e.request).then(function(response){
      return response || fetch(e.request);
    })
  );
});
