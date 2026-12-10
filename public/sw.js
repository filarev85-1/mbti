self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // 기본 네트워크 패스스루 (안드로이드 WebAPK 설치 조건 충족용)
  event.respondWith(fetch(event.request));
});