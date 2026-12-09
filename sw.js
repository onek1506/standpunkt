// Offline-Cache: App funktioniert nach dem ersten Öffnen auch ohne Netz.
const CACHE = "standpunkt-v11";
const FILES = ["./", "index.html", "styles.css", "app.js", "cards.js", "cards-en.js", "impressum.html", "datenschutz.html", "kontakt.html", "legal.css", "legal.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("standpunkt-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Netz zuerst (damit Änderungen sofort ankommen), Cache als Rückfall.
// Nur eigene Dateien und nur erfolgreiche Antworten landen im Cache.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === "basic") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
