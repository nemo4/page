// 초경량 서비스 워커
// 현재는 캐시 없이 네트워크 통과 방식이라 별도 캐시 목록/버전이 없음.
// 캐시를 도입할 경우 공통 레이아웃 스크립트(layout.js)도 반드시 캐시 대상에 포함할 것.
self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // 네트워크 요청 그대로 통과
  e.respondWith(fetch(e.request).catch(() => new Response('오프라인 상태입니다.')));
});
