# Project Guidelines (nemo4/page)

## 1. 기술 스택 및 구조 원칙
- 본 프로젝트는 별도의 백엔드나 빌드 도구(Webpack, Vite 등) 없이 **순수 HTML5, CSS3, Vanilla JavaScript**로만 구성된 정적 PWA 웹페이지입니다.
- UI 스타일링은 커스텀 CSS를 최소화하기 위해 **Bootstrap 5.3 CDN** 사용을 허용하며, React, Vue, jQuery 같은 JS 프레임워크나 npm 패키지는 임의로 추가하지 마세요.
- 기존 파일 구조(`index.html`, `go.html`, `openWeb.html`, `openYoutube.html`, `sw.js`, `manifest.json`)를 유지하며, 불필요하게 파일을 쪼개지 마세요.
- `go.html`은 인앱 브라우저 탈출 전용 초경량 페이지이므로 외부 CDN 없이 인라인 코드로 유지하세요.

## 2. PWA 및 캐시 관리 규칙 (중요)
- `index.html`, `go.html`, `openWeb.html`, `openYoutube.html` 등의 정적 리소스를 수정할 때는 반드시 `sw.js`(Service Worker)의 캐시 버전이나 캐시 대상 파일 목록에 반영이 필요한지 확인하고 함께 업데이트하세요.
- `manifest.json`의 아이콘 경로(`logo.png`, `logo_192.png`)와 설정이 깨지지 않도록 유지하세요.

## 3. 코드 작성 및 호환성 스타일
- 모바일 환경(특히 카카오톡, 인스타그램 등 인앱 브라우저 우회 및 외부 앱 스킴 호출)에서의 동작 호환성을 최우선으로 고려하세요.
- 코드 내 주석과 설명은 한국어로 명확하게 작성하세요.
- 수정 제안 시 변경된 부분과 그 이유를 간결하게 요약해 주세요.