# NEMO UTILITY HUB (`nemo4/page`)

카카오톡, 인스타그램 등 모바일 인앱 브라우저(웹뷰)를 벗어나 시스템 기본 브라우저나 전용 앱으로 즉시 연결해 주는 정적 PWA 웹 유틸리티 허브입니다.

- **서비스 URL**: https://nemo4.github.io/page/

## 주요 기능

- **외부 브라우저 탈출 링크 생성 (`index.html`)**: 공유할 URL을 입력하면 인앱 브라우저 우회용 링크(`go.html?u=...`)를 생성합니다.
- **초경량 리다이렉트 (`go.html`)**: Android(`intent://`) 및 iOS 카카오톡(`kakaotalk://web/openExternal`) 스킴을 통해 외부 브라우저로 빠르게 전환하며, 실패 시 수동 이동 버튼을 제공합니다.
- **PWA Web Share Target**: 안드로이드 공유 메뉴에서 NEMO 앱으로 링크를 바로 전달해 탈출 링크로 변환·복사할 수 있습니다.
- **YouTube / 웹 연결 페이지**: 유튜브 앱 및 웹 연결용 `openYoutube.html`, `openWeb.html`을 함께 제공합니다.

## 파일 구조

```text
.
├── index.html         # 메인 허브 UI 및 탈출 링크 생성기 (Bootstrap 5.3)
├── go.html            # 인앱 브라우저 탈출 전용 초경량 리다이렉트 페이지
├── openWeb.html       # 유튜브 웹/기본 브라우저 연결 페이지
├── openYoutube.html   # 유튜브 공식 앱 연결 페이지
├── manifest.json      # PWA 설정 및 Web Share Target 정의
└── sw.js              # 초경량 Service Worker
```

## 기술 스택

- **Frontend**: HTML5, Vanilla JavaScript, Bootstrap 5.3 (CDN)
- **Hosting**: GitHub Pages (별도 백엔드 및 빌드 도구 없음)
