# Project Guidelines (nemo4/page)

## 1. 기술 스택 및 구조 원칙
- 본 프로젝트는 별도의 백엔드나 빌드 도구(Webpack, Vite, Node.js 번들러 등) 없이 **순수 HTML5, CSS3, Vanilla JavaScript**로만 구성된 정적 PWA 웹페이지입니다.
- **프레임워크 제한:** React, Vue, Svelte, jQuery 같은 무거운 UI/DOM 프레임워크나 npm 패키지는 사용하지 않습니다.
- **CDN 라이브러리 허용 기준:**
  - UI 스타일링은 커스텀 CSS를 최소화하기 위해 **Bootstrap 5.3 CDN**을 사용합니다.
  - 브라우저 단독으로 처리하기 복잡한 특수 기능(예: EXIF 메타데이터 파싱/삽입 `piexifjs`, EXIF 메타데이터 읽기 `exifr`, ZIP 압축 `JSZip`, 지도 선택 `Leaflet`, 인터랙티브 이미지 크롭·회전 `Cropper.js`, QR 코드 생성 `qrcode-generator`, QR 코드 해석 `jsQR`, 허용된 사람 전용 로그인 `Google Identity Services`(accounts.google.com, `layout.js`의 관리자 로그인 레이어를 열 때만 동적으로 로드), 기기 간 연결 `PeerJS`, 구글 홈 스피커 캐스트 `Google Cast Web Sender SDK`(gstatic.com, `radio.html`에서 보안 연결일 때만 로드))에 한해 검증된 경량 단일 목적 라이브러리의 CDN 연결을 허용합니다.
  - CDN 주소는 정확한 버전까지 고정하고(`exifr@7` 같은 범위 버전 금지), `<script>`·`<link>` 태그에 `integrity="sha384-…"`(SRI)와 `crossorigin="anonymous"`를 붙입니다. 버전을 바꾸면 해시도 다시 계산합니다(`curl -s <주소> | openssl dgst -sha384 -binary | openssl base64 -A`). 주소가 버전 없이 고정된 구글 스크립트(GSI, Cast SDK)는 SRI를 붙이지 않습니다.
- **파일 구조 유지:** 기존 페이지(`index.html`, `link.html`, `qr.html`, `json.html`, `chat.html`, `radio.html`, `n8n.html`, `upload.html`, `go.html`, `exif.html`, `camera.html`, `openWeb.html`, `openYoutube.html`, `privacy.html`, `layout.js`, `sw.js`, `manifest.json`, 허브 아이콘 `logo.png`·`logo_192.png`·`logo_512.png`·`logo_maskable_512.png`, 도구별 앱 파일 폴더 `app/`) 구조를 유지하며 불필요하게 파일을 분리하지 않습니다. 새 도구는 도구 하나당 페이지 하나로 추가합니다.
- **메인 페이지(`index.html`):** 개인용 유틸리티 허브(도구 런처)입니다. 도구 기능을 직접 넣지 않고 검색·즐겨찾기·최근 사용·전체 도구 카드만 보여 줍니다. 예전 주소 호환을 위해 `?u=`/`?url=`은 `go.html`로, 공유 메뉴(Web Share Target)의 `?share_url=`/`text`/`title`은 `link.html`로 넘기는 스크립트를 유지합니다.
- **도구 추가 방법:** 새 페이지를 만들고 `layout.js`의 `TOOLS` 배열에 한 줄(`id`, `page`, `href`, `icon`(이모지), `name`, `category`, `nav`, `desc`, 외부 사이트면 `external`, 관리자 로그인이 필요한 도구면 `admin: true`)을 추가합니다. 메인 카드·헤더 메뉴(`nav: true`인 것만)에 자동 반영됩니다(푸터에는 도구 목록을 두지 않음). `id`는 즐겨찾기 저장 키이므로 한 번 정하면 바꾸지 않습니다. 도구별 앱 매니페스트·아이콘도 함께 추가합니다(아래 "도구별 앱(PWA)").
- **공통 레이아웃:** `index.html`, `link.html`, `qr.html`, `json.html`, `chat.html`, `radio.html`, `n8n.html`, `upload.html`, `exif.html`, `camera.html`, `privacy.html`의 상단 메뉴(헤더), 푸터, 로고 SVG 심볼(`#nemo-logo`)은 `layout.js` 한 곳에서만 관리합니다. 각 페이지에는 `<body>` 바로 아래에 `<nemo-header></nemo-header>`와 `<script src="layout.js"></script>`(defer 금지), 본문 맨 아래에 `<nemo-footer></nemo-footer>`만 두고, 헤더·푸터 HTML을 페이지에 다시 복사하지 않습니다. 메뉴 도구 목록은 `TOOLS` 배열, 푸터(로고·소개 한 줄, 안내 링크, 저작권)는 `FOOTER_HTML`·`FOOTER_INFO_ITEMS`에서 고칩니다.
- **도구 페이지 제목·설명(?) 규칙:** 도구 페이지는 도구로서 화면 영역을 최대한 쓰도록, 도구 이동은 주로 메인(홈) 화면에서 안내합니다. 헤더는 PC·모바일 모두 `로고 — 도구 이름(가운데) — 👤(관리자 로그인) · ? · 햄버거(☰)` 한 줄이고(도구 페이지의 576px 미만 화면은 로고 옆 글자를 숨겨 한 줄을 유지) 메뉴는 햄버거 안에만 둡니다(`navbar-expand-*` 쓰지 않음). `TOOLS`에 있는 도구 페이지는 `layout.js`가 헤더에 도구 이름과 ? 버튼을 자동으로 넣고, ?를 누르면 설명 팝업(모바일은 아래에서 올라오는 시트)을 띄웁니다. 각 페이지 본문 맨 위 제목 영역(`<section>`)은 `d-none`으로 숨기고(설명 원문 보관용), `<main>`은 `py-3`을 씁니다. 팝업 내용은 페이지의 `[data-page-help]` 요소들(`d-none`이어도 됨)에서 가져오며, 없으면 `TOOLS`의 `desc`를 보여 줍니다. 제목 영역을 스크립트로 `d-none` 토글하는 페이지(`chat.html`의 `#hero`)는 숨김 클래스를 안쪽 래퍼에 둡니다.
- **로컬 저장소:** 즐겨찾기·최근 사용 도구 목록(`nemo.hub.v1` 키)과 라디오 최근 재생 순서·볼륨(`radio.html`, `nemo.radio.v1` 키, 방송 목록 자체는 코드에 고정)만 `localStorage`에 저장합니다. 저장 항목을 늘리거나 바꾸면 `privacy.html`의 '내 기기에 저장되는 정보'도 함께 고칩니다. 관리자 로그인 표시(`nemo.auth.v1` 키: n8n이 발급한 토큰·이메일·이름·만료 시각)도 토큰 만료(12시간)까지 `localStorage`에 둡니다(새 탭·설치한 도구 앱에서도 유지, 만료되면 `layout.js`가 지움).
- **개인정보 처리방침:** `privacy.html`은 실제 동작 기준으로 작성되어 있습니다. 외부 서비스(CDN, 지도 등) 연결, 쿠키·로컬 저장소·분석 도구 사용 여부가 바뀌면 `privacy.html` 내용과 시행일을 함께 갱신하세요.
- `go.html`은 인앱 브라우저 탈출 전용 초경량 리다이렉트 페이지이므로 외부 CDN 없이 인라인 코드로 유지합니다.
- **관리자 로그인(`layout.js` 공용, `window.NEMO_AUTH`):** 로그인은 n8n 웹훅 기능을 쓰는 관리 도구(`admin: true`: `n8n.html` n8n 관리, `upload.html` 파일 업로드)에만 쓰고, 페이지마다 따로 만들지 않습니다.
  - 헤더 오른쪽 작은 👤 버튼(로그인하면 초록색, 설치한 관리 도구 앱은 앱 상단 바 왼쪽) → 로그인 레이어(`#nemoLogin`, 모바일은 아래 시트)에서 구글 로그인 → 운영자 n8n 웹훅 `/webhook/nemo-api/auth/login`이 구글 토큰과 허용 이메일을 확인하고 12시간짜리 JWT 발급. 로그인 상태에서 👤를 누르면 계정·만료 시각·[로그아웃]이 보입니다. 구글 로그인 스크립트는 레이어를 열 때만 불러옵니다.
  - `admin: true` 도구는 로그인했을 때만 메인 카드·즐겨찾기·최근 사용·헤더 메뉴에 보입니다(`data-nemo-admin-only`, `<html>`의 `nemo-admin` 클래스). 화면에서만 숨기는 것이며 실제 보호는 n8n의 JWT 검사입니다. 주소로 바로 들어오면 페이지가 "로그인이 필요합니다" 카드와 `data-nemo-login` 버튼(같은 레이어를 엶)을 보여 줍니다.
  - 페이지는 `NEMO_AUTH.read()`(로그인 정보 또는 null), `NEMO_AUTH.fetch(path, options)`(토큰·ngrok 헤더를 붙여 요청, 401/403이면 로그아웃 후 `err.authError`), `NEMO_AUTH.headers()`·`url(path)`(XHR용), `NEMO_AUTH.logout(msg)`, `NEMO_AUTH.open(msg)`, `NEMO_AUTH.onChange(fn(auth, msg))`(로그인·로그아웃·다른 탭·만료 때 호출)만 씁니다. n8n 주소·구글 클라이언트 ID(공개 값)·로그인 처리는 `layout.js`에만 둡니다.
  - n8n 주소가 ngrok 무료 주소라 요청마다 `ngrok-skip-browser-warning` 헤더를 붙입니다(`NEMO_AUTH`가 자동으로 붙임). 비밀값(JWT 비밀키, 허용 목록)은 n8n에만 두고 페이지 코드에 넣지 않습니다. 앱 안 브라우저에서는 구글 로그인이 막히므로 레이어에서 `go.html`로 기본 브라우저 열기를 안내합니다.
- **NEMO API 설계 규칙 (n8n 웹훅으로 새 기능을 만들 때 반드시 지킬 것):**
  - **주소:** 모두 `POST /webhook/nemo-api/<분류>/<동작>` 한 가지 모양으로 만듭니다. 분류는 명사(여러 개를 다루면 복수형, 예: `workflows`), 동작은 소문자 동사(여러 단어면 `-`로 연결)입니다. 예) `auth/login`, `workflows/list`, `workflows/set-active`, 앞으로 `workflows/run`, `notes/list`. `nemo-login`처럼 규칙 밖 주소나 `workflow-active`처럼 분류 없는 주소는 만들지 않습니다. (예외: `upload.html`이 쓰는 기존 주소 `nemo-api/upload`·`nemo-api/list`·`nemo-api/delete`는 n8n 워크플로와 맞춰 그대로 둡니다. 새로 만들지는 않습니다.)
  - **n8n 워크플로 이름:** `NEMO API · <한국어 설명> (<분류>/<동작>)`. 예) `NEMO API · 로그인 (auth/login)`, `NEMO API · 워크플로 목록 (workflows/list)`, `NEMO API · 워크플로 켜기·끄기 (workflows/set-active)`. 워크플로 하나에 웹훅 주소 하나를 둡니다.
  - **태그:** 모든 NEMO API 워크플로에 `nemo-api` 태그를 붙입니다. 이 태그(또는 `nemo-`로 시작하는 웹훅 주소)가 있으면 `n8n.html`에서 🔒 보호되어 켜고 끌 수 없고, 목록 맨 아래 'NEMO API' 묶음으로 따로 보입니다. 그 밖에 페이지에서 못 바꾸게 할 워크플로에는 `nemo-protected` 태그를 붙입니다.
  - **인증:** `auth/login`을 뺀 모든 주소는 Webhook 노드 Authentication을 `JWT Auth`(로그인이 발급한 것과 같은 자격 증명)로 둡니다. 토큰 없음·만료는 n8n이 403으로 거절하고, 페이지는 401/403을 받으면 로그아웃 후 다시 로그인하게 합니다.
  - **요청·응답:** 요청 본문과 응답은 JSON입니다. Webhook 노드는 `Respond: Using 'Respond to Webhook' Node`, CORS(Allowed Origins)는 `https://nemo4.github.io,http://localhost:8765`입니다. 실패는 `{ "error": "<사용자에게 보여 줄 한국어 문구>" }`와 알맞은 상태 코드(잘못된 요청 400, 허용 안 됨 401, 보호·충돌 409)로 돌려주며, 페이지는 이 `error` 문구를 그대로 보여 줍니다. 403은 토큰 거절 전용이라 기능 오류에는 쓰지 않습니다.
  - **응답에 담는 정보:** 페이지에 필요한 값만 골라 보냅니다(노드 구성·자격 증명·내부 설정은 보내지 않음). 바꾸는 동작(켜기·끄기, 실행, 삭제 등)은 페이지에서 확인창을 거치고, n8n 쪽에서도 요청 값을 검사합니다.
  - **페이지 코드:** 기능 주소는 페이지 스크립트 위쪽 상수(예: `WF_PATH = '/nemo-api/workflows/list'`)로만 두고 요청은 `NEMO_AUTH.fetch`로 보내며, 새 기능을 추가하면 이 규칙과 `privacy.html`(서버로 보내는 정보)을 함께 갱신합니다.

## 2. PWA 및 캐시 관리 규칙 (중요)
- `sw.js`는 자체 캐시 없이 **같은 사이트 파일을 매번 서버에 확인(`cache: 'no-cache'`)** 하는 방식입니다. GitHub Pages의 10분 캐시 때문에 푸시 직후 예전 HTML·`layout.js`가 섞이는 문제를 막기 위한 것이므로, 파일을 추가·수정해도 캐시 목록이나 버전 번호를 관리할 필요가 없습니다. 파일 주소에 `?v=` 같은 버전 번호도 붙이지 않습니다.
- 새 페이지에서 서비스 워커를 등록할 때는 다른 페이지와 같이 `register('./sw.js', { scope: './', updateViaCache: 'none' })`를 사용해 `sw.js` 자체도 항상 최신으로 확인되게 합니다.
- 오프라인 지원을 위해 Cache Storage를 도입하게 되면 이 방식과 `privacy.html`의 앱 설치(PWA) 항목을 함께 다시 검토하세요.
- `manifest.json`의 아이콘(`logo_192.png`·`logo_512.png`는 `any`, 가운데 80% 안에 로고를 둔 `logo_maskable_512.png`는 `maskable`, 파비콘은 `logo.png`)과 Web Share Target 설정이 깨지지 않도록 유지하세요. `sizes`는 실제 그림 크기와 같게 적습니다.
- **도구별 앱(PWA):** 도구 페이지는 각자 `app/<도구 id>.json` 매니페스트(시작 주소 = 그 페이지, `scope: "../"`, `id` = 페이지 파일명)와 아이콘 `app/<도구 id>-192.png`·`-512.png`(가운데 80% 안전 영역 안에 그림, maskable 겸용)를 씁니다. 페이지 `<head>`의 `<link rel="manifest">`·`apple-touch-icon`·`apple-mobile-web-app-title`이 이 파일들을 가리키므로, 그 페이지에서 설치하면 그 도구가 첫 화면인 앱이 됩니다. 메인(`index.html`)·`privacy.html`은 허브 앱(`manifest.json`)이며 Web Share Target은 허브 앱에만 둡니다. 새 도구를 추가하면 이 세 가지(매니페스트·아이콘 2개)도 함께 만듭니다. 아이콘 PNG는 256색 팔레트로 압축해 넣습니다(512px 기준 약 20KB, 압축 전 약 270KB). 매니페스트 `start_url`은 `../<페이지>.html?app`이고, 설치된 도구 앱 창으로 열리면(`?app`이 있거나 같은 사이트의 이전 페이지 없이 열림) `layout.js`가 허브 헤더·푸터 대신 도구 이름과 ? 버튼만 있는 앱 상단 바를 보여 줍니다(`<html>`에 `nemo-app` 클래스). 허브 앱에서 메뉴로 들어온 도구 페이지는 지금처럼 헤더·푸터를 보여 줍니다.
- **앱 설치 버튼:** `layout.js`가 `beforeinstallprompt`를 받아 `[data-nemo-install]` 버튼(? 팝업 아래, 모바일 메뉴 맨 아래, 메인 화면)을 보여 주고 누르면 설치 창을 띄웁니다. 아이폰은 "공유 → 홈 화면에 추가" 안내, 카카오톡 등 앱 안 브라우저는 `go.html`로 기본 브라우저에서 여는 안내를 보여 주며, 설치된 앱으로 열면 버튼을 숨깁니다. `[data-nemo-install-show]`는 설치할 수 있을 때만 보이는 요소입니다.

## 3. 코드 작성 및 호환성 스타일
- 모바일 환경(카카오톡, 인스타그램 등 인앱 브라우저 우회 및 모바일 터치 제스처)에서의 동작 호환성을 최우선으로 고려하세요.
- 코드 내 주석과 설명은 한국어로 명확하게 작성하세요.
- 수정 제안 시 변경된 부분과 그 이유를 간결하게 요약해 주세요.