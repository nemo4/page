# Project Guidelines (nemo4/page)

## 1. 기술 스택 및 구조 원칙
- 본 프로젝트는 별도의 백엔드나 빌드 도구(Webpack, Vite, Node.js 번들러 등) 없이 **순수 HTML5, CSS3, Vanilla JavaScript**로만 구성된 정적 PWA 웹페이지입니다.
- **프레임워크 제한:** React, Vue, Svelte, jQuery 같은 무거운 UI/DOM 프레임워크나 npm 패키지는 사용하지 않습니다.
- **CDN 라이브러리 허용 기준:**
  - UI 스타일링은 커스텀 CSS를 최소화하기 위해 **Bootstrap 5.3 CDN**을 사용합니다.
  - 브라우저 단독으로 처리하기 복잡한 특수 기능(예: EXIF 메타데이터 파싱/삽입 `piexifjs`, ZIP 압축 `JSZip`, 지도 선택 `Leaflet`, 인터랙티브 이미지 크롭·회전 `Cropper.js`, QR 코드 생성 `qrcode-generator`)에 한해 검증된 경량 단일 목적 라이브러리의 CDN 연결을 허용합니다.
- **파일 구조 유지:** 기존 페이지(`index.html`, `go.html`, `exif.html`, `camera.html`, `openWeb.html`, `openYoutube.html`, `privacy.html`, `layout.js`, `sw.js`, `manifest.json`) 구조를 유지하며 불필요하게 파일을 분리하지 않습니다.
- **공통 레이아웃:** `index.html`, `exif.html`, `camera.html`, `privacy.html`의 상단 메뉴(헤더), 푸터, 로고 SVG 심볼(`#nemo-logo`)은 `layout.js` 한 곳에서만 관리합니다. 각 페이지에는 `<body>` 바로 아래에 `<nemo-header></nemo-header>`와 `<script src="layout.js"></script>`(defer 금지), 본문 맨 아래에 `<nemo-footer></nemo-footer>`만 두고, 헤더·푸터 HTML을 페이지에 다시 복사하지 않습니다. 메뉴 추가·변경은 `NAV_ITEMS` 배열, 푸터 변경은 `FOOTER_HTML`·`FOOTER_INFO_ITEMS`에서 합니다.
- **개인정보 처리방침:** `privacy.html`은 실제 동작 기준으로 작성되어 있습니다. 외부 서비스(CDN, 지도 등) 연결, 쿠키·로컬 저장소·분석 도구 사용 여부가 바뀌면 `privacy.html` 내용과 시행일을 함께 갱신하세요.
- `go.html`은 인앱 브라우저 탈출 전용 초경량 리다이렉트 페이지이므로 외부 CDN 없이 인라인 코드로 유지합니다.

## 2. PWA 및 캐시 관리 규칙 (중요)
- 정적 HTML/리소스 파일을 추가하거나 수정할 때는 반드시 `sw.js`(Service Worker)의 캐시 버전이나 캐시 대상 파일 목록에 반영이 필요한지 확인하고 함께 업데이트하세요.
- `manifest.json`의 아이콘 경로(`logo.png`, `logo_192.png`)와 Web Share Target 설정이 깨지지 않도록 유지하세요.

## 3. 코드 작성 및 호환성 스타일
- 모바일 환경(카카오톡, 인스타그램 등 인앱 브라우저 우회 및 모바일 터치 제스처)에서의 동작 호환성을 최우선으로 고려하세요.
- 코드 내 주석과 설명은 한국어로 명확하게 작성하세요.
- 수정 제안 시 변경된 부분과 그 이유를 간결하게 요약해 주세요.