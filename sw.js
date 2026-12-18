// 초경량 서비스 워커 — 항상 최신 파일 확인 방식
// - 자체 캐시(Cache Storage)는 쓰지 않으므로 별도 캐시 목록/버전 관리가 없음.
// - GitHub Pages는 모든 파일을 10분간 캐시해도 된다고 보내므로(max-age=600),
//   푸시 직후 예전 HTML·layout.js가 섞여 보이는 문제를 막기 위해
//   우리 사이트 파일은 매번 서버에 '바뀌었는지' 확인(no-cache)한 뒤 사용함.
//   바뀌지 않았으면 서버가 짧은 304 응답만 주므로 속도 손해는 거의 없음.
// - 네트워크가 끊기면 브라우저에 남아 있는 예전 파일(HTTP 캐시)로 대신 보여 줌.
// - CDN(Bootstrap 등 외부 주소)은 버전이 주소에 박혀 있어 건드리지 않음.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

const OFFLINE_HTML =
  '<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1.0"><title>오프라인</title></head>' +
  '<body style="font-family:sans-serif;background:#212529;color:#dee2e6;text-align:center;padding:3rem 1rem">' +
  '<h1 style="font-size:1.25rem">오프라인 상태입니다</h1>' +
  '<p>인터넷 연결을 확인한 뒤 다시 시도해 주세요.</p></body></html>';

// 페이지 이동 요청은 리다이렉트된 응답을 그대로 돌려주면 브라우저가 거부하므로 리다이렉트로 바꿔 전달
function forNavigation(req, res) {
  if (req.mode === 'navigate' && res.redirected) {
    return Response.redirect(res.url, 302);
  }
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // 다른 사이트(CDN 등)나 GET이 아닌 요청은 브라우저 기본 동작에 맡김
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  e.respondWith((async () => {
    try {
      // 이동(navigate) 요청은 옵션을 바꿔 새 Request로 만들 수 없어 주소로 다시 요청
      const res = await fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
      return forNavigation(req, res);
    } catch (err) {
      // 오프라인: 브라우저에 남은 예전 파일이라도 사용
      try {
        const cached = await fetch(req.url, { cache: 'only-if-cached', mode: 'same-origin', credentials: 'same-origin' });
        return forNavigation(req, cached);
      } catch (err2) {
        if (req.mode === 'navigate') {
          return new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        }
        return Response.error();
      }
    }
  })());
});
