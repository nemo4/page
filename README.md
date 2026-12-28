# NEMO UTILITY HUB (`nemo4/page`)

내가 쓰고 싶은 유틸리티를 하나씩 추가해 나가는 개인용 정적 PWA 도구 모음입니다. 가입 없이 브라우저에서 바로 쓰고, 이미지 등 데이터는 기기 안에서만 처리합니다.

- **서비스 URL**: https://nemo4.github.io/page/

## 주요 기능

- **메인 허브 (`index.html`)**: 도구 검색, 카테고리 필터, 즐겨찾기(☆ 고정), 최근 사용 목록을 제공합니다. 즐겨찾기·최근 사용은 기기 브라우저(localStorage)에만 저장됩니다.
- **이미지 편집 (`camera.html`)**: 크기 조절(픽셀·퍼센트·긴 변 기준), 자르기, 회전·보정 후 결과를 미리 보고 JPG로 저장합니다. 스마트폰 카메라 EXIF를 입힐 수 있습니다.
- **메타데이터 (`exif.html`)**: 사진의 EXIF·GPS·촬영 설정 정보를 확인합니다.
- **탈출 링크 (`link.html`)**: 공유할 URL을 입력하면 인앱 브라우저 우회용 링크(`go.html?u=...`)와 원본 주소 QR을 만듭니다.
- **QR 읽기 (`qr.html`)**: QR 코드 이미지를 올리거나 붙여넣으면 원본 문자열과 링크(웹 주소·메일·전화·와이파이 정보 등)를 보여 줍니다.
- **JSON 표 보기 (`json.html`)**: JSON을 붙여 넣거나 파일로 불러오면 표로 보여 줍니다. 중첩 객체를 `a.b` 열로 펼치거나 접어서 보고, 정렬·검색 후 엑셀(TSV)·Markdown·HTML 표로 복사하거나 JSON·CSV 파일로 저장합니다.
- **QR 채팅 (`chat.html`)**: 한 사람이 방을 만들면 QR·6자리 코드가 나오고, 다른 사람이 QR을 찍거나 코드를 입력하면 두 기기가 WebRTC로 직접 연결되어 1:1 채팅합니다. 연결 시작에만 PeerJS 공용 중개 서버를 쓰고, 메시지는 저장하지 않습니다.
- **라디오 (`radio.html`)**: SBS·KBS·MBC·EBS·CBS 라디오를 듣고, 크롬(https)에서는 구글 홈 스피커로 캐스트할 수 있습니다. 최근 재생 순서·볼륨만 기기에 저장합니다.
- **관리자 로그인**: 헤더의 작은 👤 버튼으로 로그인 창을 열어 허용된 구글 계정으로 로그인합니다(토큰 만료 12시간까지 유지). 로그인했을 때만 관리 도구가 메인·메뉴에 보입니다.
- **n8n 관리 (`n8n.html`, 관리 도구)**: 개인 n8n 서버의 워크플로 목록을 보고 켜기·끄기를 합니다. 서버 요청 규칙은 `AGENTS.md`의 'NEMO API 설계 규칙'을 따릅니다.
- **파일 업로드 (`upload.html`, 관리 도구)**: 파일 1개를 개인 n8n 서버에 올려 조회 결과를 확인하고, 확인 후 서버의 파일을 지웁니다.
- **키즈 게임 (외부)**: 별도 저장소(`nemo4/kids-game`)의 아이용 게임으로 연결합니다.
- **초경량 리다이렉트 (`go.html`)**: Android(`intent://`) 및 iOS 카카오톡(`kakaotalk://web/openExternal`) 스킴을 통해 외부 브라우저로 빠르게 전환하며, 실패 시 수동 이동 버튼을 제공합니다.
- **PWA Web Share Target**: 안드로이드 공유 메뉴에서 NEMO 앱으로 링크를 보내면 메인이 받아 `link.html`로 넘기고, 탈출 링크로 변환·복사합니다.
- **도구별 앱 설치**: 각 도구 페이지에서 설치하면 그 도구가 첫 화면인 별도 앱(`app/<도구 id>.json`)으로 설치됩니다.
- **YouTube / 웹 연결 페이지**: 유튜브 앱 및 웹 연결용 `openYoutube.html`, `openWeb.html`을 함께 제공합니다.

## 새 도구 추가하기

1. 새 페이지(`xxx.html`)를 만들고 `<nemo-header>`, `layout.js`, `<nemo-footer>`를 다른 페이지와 같은 방식으로 넣습니다.
2. `layout.js`의 `TOOLS` 배열에 한 줄을 추가합니다. 메인 카드와 헤더 메뉴(`nav: true`)에 자동으로 나타납니다.
3. 도구별 앱 매니페스트 `app/<도구 id>.json`과 아이콘 `app/<도구 id>-192.png`·`-512.png`를 추가합니다.

자세한 규칙(공통 레이아웃, CDN 버전 고정·SRI, 캐시, NEMO API)은 `AGENTS.md`를 참고하세요.

## 파일 구조

```text
.
├── index.html         # 메인 허브 (도구 검색·즐겨찾기·최근 사용·전체 도구)
├── link.html          # 탈출 링크 생성기 + 공유 수신 화면
├── qr.html            # QR 코드 이미지 읽기
├── json.html          # JSON 표 보기
├── chat.html          # QR 2인 채팅
├── radio.html         # 라디오 (구글 홈 캐스트)
├── n8n.html           # n8n 관리 (관리자 로그인 필요)
├── upload.html        # 파일 업로드 (관리자 로그인 필요)
├── camera.html        # 이미지 편집 · 포토 변환
├── exif.html          # 이미지 메타데이터 조회
├── privacy.html       # 개인정보 처리방침
├── layout.js          # 공통 헤더·푸터·로고 + 도구 목록(TOOLS) + 앱 설치 + 관리자 로그인(NEMO_AUTH)
├── go.html            # 인앱 브라우저 탈출 전용 초경량 리다이렉트 페이지
├── openWeb.html       # 유튜브 웹/기본 브라우저 연결 페이지
├── openYoutube.html   # 유튜브 공식 앱 연결 페이지
├── manifest.json      # 허브 앱 PWA 설정 및 Web Share Target 정의
├── logo*.png          # 허브 앱 아이콘 (파비콘·192·512·maskable)
├── app/               # 도구별 앱 매니페스트와 아이콘
└── sw.js              # 초경량 Service Worker (자체 캐시 없음)
```

## 기술 스택

- **Frontend**: HTML5, Vanilla JavaScript, Bootstrap 5.3 (CDN, 버전 고정 + SRI)
- **Hosting**: GitHub Pages (별도 백엔드 및 빌드 도구 없음)
- **로그인 도구 서버**: 운영자 n8n (웹훅, ngrok 경유)
