/*
 * NEMO 공통 레이아웃 (index.html / link.html / qr.html / json.html / chat.html / radio.html / n8n.html / upload.html / exif.html / camera.html / privacy.html 공용)
 * - 도구 목록(TOOLS), 헤더 메뉴, 푸터, 로고 SVG 심볼은 이 파일에서만 수정합니다.
 * - 새 도구 추가: 페이지를 만들고 아래 TOOLS 배열에 한 줄만 추가하면
 *   메인 카드·헤더 메뉴(nav: true)에 자동으로 반영됩니다. (푸터에는 도구 목록을 두지 않음)
 * - 관리자 로그인: 헤더의 작은 👤 버튼 → 로그인 레이어(구글 로그인 → n8n 확인)
 *   admin: true인 도구는 로그인했을 때만 메인·메뉴에 보이며, 페이지는 window.NEMO_AUTH로 로그인·요청을 처리합니다.
 * - 사용법:
 *   1) <body> 바로 아래 (defer 금지: 본문보다 먼저 그려야 헤더 깜빡임이 없음)
 *        <nemo-header></nemo-header>
 *        <script src="layout.js"></script>
 *   2) 본문 맨 아래 푸터 자리
 *        <nemo-footer></nemo-footer>
 * - 구형 인앱 웹뷰 호환을 위해 customElements 대신 자리표시 태그를 실제 요소로 교체하는 방식을 씁니다.
 *   (교체하지 않고 감싸 두면 sticky-top이 감싼 태그 안에서만 동작해 고정되지 않음)
 */
(function () {
  'use strict';

  // ===== 도구 목록 (메인 카드 · 헤더 메뉴 · 푸터 공용) =====
  // id: 즐겨찾기·최근 사용 저장용 고유값 (한 번 정하면 바꾸지 말 것)
  // page: 현재 페이지 판별용 파일명 / href: 이동 주소
  // icon: 이모지 / category: 메인 필터 분류 / nav: 헤더 메뉴 노출 여부
  // external: 다른 사이트로 이동하는 링크
  // admin: 관리자 로그인(NEMO_AUTH)을 해야 메인·메뉴에 보이는 도구 (화면에서만 숨김, 실제 보호는 n8n의 토큰 검사)
  const TOOLS = [
    {
      id: 'camera', page: 'camera.html', href: './camera.html', icon: '🖼️',
      name: '이미지 편집', category: '이미지', nav: true,
      desc: '크기 조절·자르기·보정 후 JPG로 저장합니다. 카메라 EXIF도 입힐 수 있습니다.'
    },
    {
      id: 'exif', page: 'exif.html', href: './exif.html', icon: '🔍',
      name: '메타데이터', category: '이미지', nav: true,
      desc: '사진에 저장된 EXIF·GPS·촬영 설정 정보를 확인합니다.'
    },
    {
      id: 'link', page: 'link.html', href: './link.html', icon: '🔗',
      name: '탈출 링크', category: '링크', nav: true,
      desc: '카카오톡 등 인앱 브라우저 대신 기본 브라우저로 여는 링크와 QR을 만듭니다.'
    },
    {
      id: 'qr-read', page: 'qr.html', href: './qr.html', icon: '🔳',
      name: 'QR 읽기', category: '링크', nav: true,
      desc: 'QR 코드 이미지를 올리면 안에 담긴 원본 문자열과 링크를 보여 줍니다.'
    },
    {
      id: 'json-table', page: 'json.html', href: './json.html', icon: '📊',
      name: 'JSON 표 보기', category: '데이터', nav: true,
      desc: 'JSON을 붙여 넣으면 표로 보여 주고, 엑셀·노션·블로그용으로 복사합니다.'
    },
    {
      id: 'qr-chat', page: 'chat.html', href: './chat.html', icon: '💬',
      name: 'QR 채팅', category: '소통', nav: true,
      desc: 'QR을 찍으면 두 기기가 바로 연결되는 1:1 채팅입니다. 가입·저장 없음.'
    },
    {
      id: 'radio', page: 'radio.html', href: './radio.html', icon: '📻',
      name: '라디오', category: '미디어', nav: true,
      desc: 'SBS·KBS·MBC·EBS·CBS 라디오를 듣거나, 크롬에서 구글 홈 스피커로 보내 재생합니다.'
    },
    {
      // 로그인 필요 도구: 허용된 구글 계정만 로그인 → 개인 n8n 서버 웹훅으로 기능 제공
      id: 'n8n', page: 'n8n.html', href: './n8n.html', icon: '⚙️',
      name: 'n8n 관리', category: '관리', nav: true, admin: true,
      desc: '허용된 구글 계정으로 로그인해 개인 n8n 서버의 워크플로를 확인하고 켜거나 끕니다.'
    },
    {
      // 로그인 필요 도구: 개인 n8n 서버로 파일을 올려 처리(조회) 결과를 확인
      id: 'upload', page: 'upload.html', href: './upload.html', icon: '📤',
      name: '파일 업로드', category: '관리', nav: true, admin: true,
      desc: '개인 n8n 서버에 파일을 올려 조회 결과를 확인합니다. 확인이 끝나면 서버의 파일은 바로 지웁니다.'
    },
    {
      // 별도 저장소(nemo4/kids-game) GitHub Pages, 게임 쪽에 허브 복귀 버튼이 있어 같은 탭으로 엶
      id: 'kids-game', href: 'https://nemo4.github.io/kids-game/', icon: '🎮',
      name: '키즈 게임', category: '놀이', nav: true, external: true,
      desc: '친구를 골라서 돈 계산 놀이를 하는 아이용 게임입니다.'
    }
  ];

  // 헤더 메뉴: nav가 켜진 도구 + 전체 도구(메인 목록 앵커)
  const NAV_ITEMS = TOOLS
    .filter(function (t) { return t.nav; })
    .map(function (t) { return { page: t.page, href: t.href, label: t.name, external: t.external, admin: t.admin }; })
    .concat([{ href: './#tools', indexHref: '#tools', label: '전체 도구' }]);

  // ===== 즐겨찾기 · 최근 사용 (이 기기 브라우저의 localStorage에만 저장, 서버 전송 없음) =====
  const STORE_KEY = 'nemo.hub.v1';
  const RECENT_MAX = 4;

  function readStore() {
    try {
      const data = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      return {
        favorites: Array.isArray(data.favorites) ? data.favorites : [],
        recent: Array.isArray(data.recent) ? data.recent : []
      };
    } catch (e) {
      // 시크릿 모드·일부 인앱 브라우저는 저장소 접근이 막힐 수 있음 → 기능만 조용히 끔
      return { favorites: [], recent: [] };
    }
  }

  function writeStore(data) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  // 최근 사용 기록 (맨 앞에 추가, 중복 제거, 최대 RECENT_MAX개)
  function recordRecent(id) {
    const data = readStore();
    data.recent = [id].concat(data.recent.filter(function (x) { return x !== id; })).slice(0, RECENT_MAX);
    writeStore(data);
  }

  // ===== 관리자 로그인 (admin 도구 공용: n8n 관리 · 파일 업로드) =====
  // - 헤더 👤 버튼 → 로그인 레이어에서 구글 로그인 → n8n(auth/login)이 허용 이메일을 확인하고 12시간짜리 토큰 발급
  // - 로그인 표시(토큰·이메일·이름·만료 시각)는 localStorage에 두어 토큰 만료까지 새 탭·설치한 도구 앱에서도 유지
  // - 구글 로그인 스크립트는 로그인 레이어를 열 때만 불러옴 (손님이 페이지만 볼 때는 구글에 접속하지 않음)
  // - 비밀값(JWT 비밀키·허용 목록)은 n8n에만 있음. 클라이언트 ID는 공개 값
  const AUTH_KEY = 'nemo.auth.v1';
  const N8N_BASE = 'https://dennise-radiotoxic-uninimically.ngrok-free.dev/webhook';
  const LOGIN_PATH = '/nemo-api/auth/login';
  const GOOGLE_CLIENT_ID = '105356089611-26mupglsjehr765pepd128jkj16ogv4b.apps.googleusercontent.com';
  const authListeners = [];
  let authTimer = null;

  // 유효한 로그인 표시를 돌려줌 (만료됐으면 지우고 null)
  function readAuth() {
    try {
      let raw = localStorage.getItem(AUTH_KEY);
      // 예전 방식(sessionStorage)으로 로그인해 둔 탭이면 옮겨 옴
      if (!raw && window.sessionStorage && sessionStorage.getItem(AUTH_KEY)) {
        raw = sessionStorage.getItem(AUTH_KEY);
        sessionStorage.removeItem(AUTH_KEY);
        localStorage.setItem(AUTH_KEY, raw);
      }
      const s = JSON.parse(raw || 'null');
      if (s && s.token && s.exp * 1000 > Date.now()) return s;
      if (s) localStorage.removeItem(AUTH_KEY);
    } catch (e) { /* 저장소가 막힌 브라우저: 로그인 안 된 것으로 처리 */ }
    return null;
  }

  // 로그인 상태가 바뀌면 화면(헤더 버튼·관리 도구 표시)을 고치고 페이지에 알림. msg: 페이지에 보여 줄 안내 문구
  function notifyAuth(msg) {
    const auth = readAuth();
    clearTimeout(authTimer);
    // 토큰 만료 시각이 되면 자동 로그아웃 (페이지를 열어 둔 채 시간이 지난 경우)
    if (auth) authTimer = setTimeout(function () { logout('로그인 시간이 끝났습니다. 다시 로그인해 주세요.'); }, auth.exp * 1000 - Date.now() + 1000);
    updateAuthUI();
    authListeners.forEach(function (fn) { try { fn(auth, msg || ''); } catch (e) { console.error(e); } });
  }

  function logout(msg) {
    try { localStorage.removeItem(AUTH_KEY); } catch (e) { /* 무시 */ }
    if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect();
    notifyAuth(msg);
  }

  function authError() {
    const e = new Error('로그인이 필요합니다.');
    e.authError = true;
    return e;
  }

  // XHR 등 직접 요청할 때 붙일 헤더 (ngrok 무료 주소의 경고 페이지를 건너뛰는 헤더 포함). 로그인 안 했으면 null
  function authHeaders(auth) {
    auth = auth || readAuth();
    return auth ? { Authorization: 'Bearer ' + auth.token, 'ngrok-skip-browser-warning': '1' } : null;
  }

  // 토큰을 붙여 n8n 웹훅에 요청 (Promise<Response>). 토큰 없음·만료·거절(401/403)이면 로그아웃 후 err.authError
  function authFetch(path, options) {
    const auth = readAuth();
    if (!auth) { logout('로그인이 만료되었습니다. 다시 로그인해 주세요.'); return Promise.reject(authError()); }
    const opts = Object.assign({}, options || {});
    opts.headers = Object.assign({}, opts.headers || {}, authHeaders(auth));
    return fetch(N8N_BASE + path, opts).then(function (r) {
      if (r.status === 401 || r.status === 403) { logout('인증이 거절되었습니다. 다시 로그인해 주세요.'); throw authError(); }
      return r;
    }, function () {
      throw new Error('서버에 연결할 수 없습니다. 서버(n8n)가 꺼져 있을 수 있습니다.');
    });
  }

  // 페이지용 공개 기능
  window.NEMO_AUTH = {
    read: readAuth,
    fetch: authFetch,
    headers: function () { return authHeaders(); },
    url: function (path) { return N8N_BASE + path; },
    logout: logout,
    open: function (msg) { openLogin(msg); },
    // 로그인·로그아웃(다른 탭 포함)·만료 때 fn(auth 또는 null, 안내 문구) 호출
    onChange: function (fn) { authListeners.push(fn); }
  };

  // 다른 탭에서 로그인·로그아웃하면 이 탭도 맞춤
  window.addEventListener('storage', function (e) { if (e.key === AUTH_KEY) notifyAuth(''); });

  // 도구를 지금 보여 줄지 (관리 도구는 로그인했을 때만)
  function isToolVisible(t) { return !t.admin || !!readAuth(); }

  // 메인(index.html)에서 쓰도록 공개
  window.NEMO_HUB = {
    tools: TOOLS,
    isVisible: isToolVisible,
    readStore: readStore,
    writeStore: writeStore,
    recordRecent: recordRecent
  };

  // 공용 로고 심볼 (헤더·본문·푸터의 <use href="#nemo-logo">가 모두 참조)
  const LOGO_SYMBOL =
    '<svg xmlns="http://www.w3.org/2000/svg" class="d-none" aria-hidden="true">' +
      '<symbol id="nemo-logo" viewBox="0 0 100 100">' +
        '<rect width="100" height="100" fill="#000" />' +
        '<rect x="7" y="7" width="86" height="86" fill="none" stroke="#fff" stroke-width="6" />' +
        '<line x1="50" y1="7" x2="50" y2="93" stroke="#fff" stroke-width="5" />' +
        '<line x1="7" y1="50" x2="93" y2="50" stroke="#fff" stroke-width="5" />' +
        '<path d="M 20 42 L 20 18 L 36 34 L 36 18" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="square" />' +
        '<path d="M 80 18 L 61 18 L 61 42 L 80 42 M 61 30 L 76 30" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="square" />' +
        '<path d="M 20 82 L 20 58 L 28 70 L 36 58 L 36 82" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="square" />' +
        '<rect x="61" y="58" width="19" height="24" fill="none" stroke="#fff" stroke-width="5.5" />' +
      '</symbol>' +
    '</svg>';

  // 현재 파일명 (GitHub Pages의 /page/ 처럼 파일명이 없으면 index.html로 간주)
  const current = location.pathname.split('/').pop() || 'index.html';
  const isIndex = current === 'index.html';

  // 도구 페이지에 들어오면 '최근 사용'에 기록 (헤더 메뉴·주소창으로 와도 반영)
  TOOLS.forEach(function (t) {
    if (t.page && t.page === current) recordRecent(t.id);
  });

  function renderItem(item) {
    const active = item.page === current;
    // 메인에서는 같은 문서 안 앵커로 이동(새로고침 방지), 다른 페이지에서는 메인으로 이동
    const href = isIndex && item.indexHref ? item.indexHref : item.href;
    const attrs = [
      'class="nav-link text-nowrap' + (active ? ' active' : '') + '"',
      'href="' + href + '"'
    ];
    if (active) attrs.push('aria-current="page"');
    const label = item.external
      ? item.label + ' <span class="small opacity-75" aria-hidden="true">↗</span><span class="visually-hidden">(외부 사이트)</span>'
      : item.label;
    // 관리 도구는 로그인했을 때만 보임 (updateAuthUI가 d-none을 바꿈)
    const li = item.admin
      ? '<li class="nav-item' + (readAuth() ? '' : ' d-none') + '" data-nemo-admin-only>'
      : '<li class="nav-item">';
    return li + '<a ' + attrs.join(' ') + '>' + label + '</a></li>';
  }

  // 지금 보고 있는 도구 (메인·개인정보 처리방침 등 도구가 아닌 페이지는 null)
  const currentTool = TOOLS.filter(function (t) { return t.page && t.page === current; })[0] || null;

  // 앱 설치 버튼 문구: 도구 페이지는 그 도구 앱(app/<id>.json), 나머지는 허브 앱(manifest.json)으로 설치됨
  const INSTALL_LABEL = (currentTool ? "'" + currentTool.name + "'" : 'NEMO') + ' 앱으로 설치';

  // 도구 페이지 전용: 헤더 가운데 도구 이름 + 햄버거 왼쪽 ? 버튼 (PC·모바일 같은 모양, 도구 화면 영역을 최대한 확보)
  // 설명 내용은 페이지의 [data-page-help] 요소에서 가져오고, 없으면 TOOLS의 desc를 보여 줌
  const TOOL_TITLE_HTML = currentTool
    ? '<div class="nemo-tool-title text-center text-truncate fw-bold px-2">' + currentTool.name + '</div>'
    : '';
  const HELP_BTN_HTML = currentTool
    ? '<button type="button" class="btn btn-outline-secondary rounded-circle p-0 fw-bold nemo-help-btn" style="width: 32px; height: 32px; line-height: 1;" ' +
        'data-bs-toggle="modal" data-bs-target="#nemoHelp" aria-label="' + currentTool.name + ' 설명 보기" title="설명 보기">?</button>'
    : '';
  // 설명 팝업: 모바일은 화면 아래에서 올라오는 시트, PC는 가운데 팝업
  const HELP_MODAL_HTML = currentTool
    ? '<style>' +
        '@media (max-width: 991.98px) {' +
          '#nemoHelp .modal-dialog { align-items: flex-end; margin: 0 auto; padding: 0 .5rem .5rem; min-height: 100%; }' +
          '#nemoHelp .modal-content { border-radius: 1.25rem; }' +
        '}' +
        // 로고 쪽과 버튼 쪽 폭을 같게 나눠 도구 이름이 화면 정가운데에 오게 함 (PC·모바일 공통, 로고 링크 자체는 늘리지 않음)
        '.nemo-nav-left, .nemo-nav-right { flex: 1 1 0; min-width: max-content; }' +
        '.nemo-nav-right { justify-content: flex-end; }' +
        '.nemo-tool-title { flex: 0 1 auto; min-width: 0; }' +
      '</style>' +
      '<div class="modal fade" id="nemoHelp" tabindex="-1" aria-labelledby="nemoHelpTitle" aria-hidden="true">' +
        '<div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">' +
          '<div class="modal-content bg-body-tertiary">' +
            '<div class="modal-header border-0 pb-0">' +
              '<h2 class="modal-title h5 fw-bold" id="nemoHelpTitle">' + currentTool.icon + ' ' + currentTool.name + '</h2>' +
              '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="닫기"></button>' +
            '</div>' +
            '<div class="modal-body text-body-secondary" id="nemoHelpBody"><p class="mb-0">' + currentTool.desc + '</p></div>' +
            // 앱 설치 버튼: 설치할 수 있을 때만 보임 (아래 '앱 설치' 참고)
            '<div class="modal-footer border-0 pt-0 d-none" data-nemo-install-show>' +
              '<button type="button" class="btn btn-primary w-100" data-nemo-install>📲 ' + INSTALL_LABEL + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    : '';

  // 앱 설치 안내 팝업 (아이폰·앱 안 브라우저처럼 설치 창을 바로 띄울 수 없을 때)
  const INSTALL_MODAL_HTML =
    '<div class="modal fade" id="nemoInstall" tabindex="-1" aria-labelledby="nemoInstallTitle" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered">' +
        '<div class="modal-content bg-body-tertiary">' +
          '<div class="modal-header border-0 pb-0">' +
            '<h2 class="modal-title h5 fw-bold" id="nemoInstallTitle">📲 ' + INSTALL_LABEL + '</h2>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="닫기"></button>' +
          '</div>' +
          '<div class="modal-body text-body-secondary" id="nemoInstallBody"></div>' +
        '</div>' +
      '</div>' +
    '</div>';

  // 관리자 로그인 버튼 (헤더 오른쪽 작은 👤, 로그인하면 초록색) — 누르면 로그인 레이어
  const LOGIN_BTN_HTML =
    '<button type="button" class="btn btn-outline-secondary rounded-circle p-0 nemo-login-btn" style="width: 32px; height: 32px; line-height: 1; font-size: .85rem;" ' +
      'data-nemo-login aria-label="관리자 로그인" title="관리자 로그인">👤</button>';

  // 로그인 레이어: 로그인 전(구글 버튼) / 로그인 후(계정·로그아웃). 모바일은 아래에서 올라오는 시트
  const LOGIN_MODAL_HTML =
    '<style>' +
      '@media (max-width: 991.98px) {' +
        '#nemoLogin .modal-dialog { align-items: flex-end; margin: 0 auto; padding: 0 .5rem calc(.5rem + env(safe-area-inset-bottom, 0px)); min-height: 100%; }' +
        '#nemoLogin .modal-content { border-radius: 1.25rem; }' +
      '}' +
      '#nemoGBtn { min-height: 44px; }' +
    '</style>' +
    '<div class="modal fade" id="nemoLogin" tabindex="-1" aria-labelledby="nemoLoginTitle" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered" style="max-width: 400px;">' +
        '<div class="modal-content bg-body-tertiary">' +
          '<div class="modal-header border-0 pb-0">' +
            '<h2 class="modal-title h5 fw-bold" id="nemoLoginTitle">👤 관리자 로그인</h2>' +
            '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="닫기"></button>' +
          '</div>' +
          '<div class="modal-body text-center">' +
            // 로그인 전
            '<div id="nemoLoginOut">' +
              '<p class="small text-body-secondary mb-3">허용된 구글 계정으로 로그인하면 관리 도구(n8n 관리 · 파일 업로드)가 보입니다.</p>' +
              '<div id="nemoLoginInApp" class="alert alert-warning small text-start d-none">' +
                '<div class="fw-bold mb-1">기본 브라우저에서 열어 주세요</div>' +
                '<p class="mb-2">카카오톡·인스타그램 같은 앱 안 브라우저에서는 구글 로그인이 막혀 있습니다.</p>' +
                '<a id="nemoLoginInAppLink" class="btn btn-warning btn-sm" href="./go.html">기본 브라우저로 열기</a>' +
              '</div>' +
              '<div id="nemoGBtn" class="d-flex justify-content-center"></div>' +
            '</div>' +
            // 로그인 후
            '<div id="nemoLoginIn" class="d-none">' +
              '<div class="fw-semibold text-break" id="nemoLoginName"></div>' +
              '<div class="small text-body-secondary text-break" id="nemoLoginEmail"></div>' +
              '<div class="small text-body-secondary mt-1 mb-3" id="nemoLoginExp"></div>' +
              '<button type="button" class="btn btn-outline-secondary w-100" data-nemo-logout>로그아웃</button>' +
            '</div>' +
            '<div id="nemoLoginMsg" class="small mt-3 d-none" role="alert"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  // ===== 도구 앱 모드 =====
  // 도구 페이지에서 설치한 앱(app/<도구 id>.json)으로 열었을 때는 허브 헤더·푸터 없이 별도 앱처럼 보여 줌
  // - 설치된 앱 창(standalone)이고, 시작 주소 표시(?app)가 있거나 다른 페이지에서 넘어온 게 아닐 때
  // - 허브 앱(NEMO)에서 메뉴로 들어온 도구 페이지는 이전 페이지(referrer)가 있으므로 지금처럼 헤더를 보여 줌
  const isStandaloneWindow = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const cameFromSite = (function () {
    try { return !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) { return false; }
  })();
  const isToolApp = !!currentTool && isStandaloneWindow && (/[?&]app(=|&|$)/.test(location.search) || !cameFromSite);
  if (isToolApp) document.documentElement.classList.add('nemo-app');

  // 도구 앱용 상단 바: 가운데 도구 이름 + 오른쪽 ? 버튼만 (로고·메뉴 없음)
  const APP_HEADER_HTML = isToolApp
    ? '<style>' +
        '.nemo-app-bar { padding-top: env(safe-area-inset-top, 0px); }' +
        '.nemo-app-bar .nemo-app-side { width: 40px; flex: 0 0 40px; }' +
        // 설명 팝업은 화면 크기와 상관없이 아래에서 올라오는 시트
        '#nemoHelp .modal-dialog { align-items: flex-end; margin: 0 auto; padding: 0 .5rem calc(.5rem + env(safe-area-inset-bottom, 0px)); min-height: 100%; }' +
        '#nemoHelp .modal-content { border-radius: 1.25rem; }' +
      '</style>' +
      '<header class="sticky-top border-bottom bg-body-tertiary nemo-app-bar">' +
        '<div class="container d-flex align-items-center py-2" style="max-width: 1060px; min-height: 52px;">' +
          // 관리 도구 앱은 왼쪽에 로그인 버튼 (설치한 도구 앱 창에서도 로그인·로그아웃할 수 있게)
          '<div class="nemo-app-side">' + (currentTool.admin ? LOGIN_BTN_HTML : '') + '</div>' +
          '<div class="flex-grow-1 text-center text-truncate fw-bold fs-6 px-2">' + currentTool.icon + ' ' + currentTool.name + '</div>' +
          '<div class="nemo-app-side d-flex justify-content-end">' + HELP_BTN_HTML + '</div>' +
        '</div>' +
      '</header>'
    : '';

  const HEADER_HTML = isToolApp ? (APP_HEADER_HTML + HELP_MODAL_HTML + INSTALL_MODAL_HTML + LOGIN_MODAL_HTML) :
    LOGO_SYMBOL +
    '<header class="sticky-top border-bottom bg-body-tertiary">' +
      '<nav class="navbar py-2">' +
        '<div class="container" style="max-width: 1060px;">' +
          '<div class="nemo-nav-left">' +
          '<a href="./" class="navbar-brand d-inline-flex align-items-center gap-2" aria-label="NEMO 홈">' +
            '<svg width="32" height="32" class="rounded border" aria-hidden="true"><use href="#nemo-logo" /></svg>' +
            // 도구 페이지의 좁은 화면(576px 미만)은 로고 글자를 숨겨 도구 이름·버튼(👤 ? ☰)이 한 줄에 들어가게 함
            '<span class="lh-1' + (currentTool ? ' d-none d-sm-inline' : '') + '">' +
              '<strong class="d-block fs-6">NEMO</strong>' +
              '<small class="text-body-secondary fs-6" style="--bs-text-opacity: .75; font-size: .7rem !important;">UTILITY HUB</small>' +
            '</span>' +
          '</a>' +
          '</div>' +
          TOOL_TITLE_HTML +
          '<div class="nemo-nav-right d-flex align-items-center gap-2">' +
            LOGIN_BTN_HTML +
            HELP_BTN_HTML +
            '<button class="navbar-toggler border-0 px-2" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="메뉴 열기">' +
              '<span class="navbar-toggler-icon"></span>' +
            '</button>' +
          '</div>' +
          '<div class="collapse navbar-collapse" id="mainNav">' +
            '<ul class="navbar-nav pt-2">' + NAV_ITEMS.map(renderItem).join('') +
              // 메뉴 맨 아래 앱 설치
              '<li class="nav-item d-none" data-nemo-install-show>' +
                '<button type="button" class="nav-link text-start w-100 text-info" data-nemo-install>📲 ' + INSTALL_LABEL + '</button>' +
              '</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</nav>' +
    '</header>' +
    HELP_MODAL_HTML +
    INSTALL_MODAL_HTML +
    LOGIN_MODAL_HTML;

  // ===== 앱 설치 =====
  // - 안드로이드·PC 크롬/엣지/삼성 인터넷: beforeinstallprompt를 받아 두었다가 버튼을 누르면 설치 창을 띄움
  // - 아이폰: 설치 창을 띄우는 기능이 없어 '공유 → 홈 화면에 추가' 안내를 보여 줌
  // - 카카오톡 등 앱 안 브라우저: 설치가 안 되므로 기본 브라우저로 여는 방법을 안내
  // - 이미 설치한 앱으로 열었으면 버튼을 숨김
  // 버튼: [data-nemo-install]은 누르면 설치, [data-nemo-install-show]는 설치할 수 있을 때만 보임
  const ua = navigator.userAgent;
  const isStandalone = isStandaloneWindow;
  const isInApp = /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|DaumApps|everytimeApp|Whale\/.*inapp/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let installPrompt = null;
  // 'prompt' | 'ios' | 'inapp' | null(버튼 숨김)
  let installMode = isStandalone ? null : (isInApp ? 'inapp' : (isIOS ? 'ios' : null));

  function updateInstallUI() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-nemo-install-show]'), function (el) {
      el.classList.toggle('d-none', !installMode);
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installPrompt = e;
    if (!isStandalone) installMode = 'prompt';
    updateInstallUI();
  });
  window.addEventListener('appinstalled', function () {
    installPrompt = null;
    installMode = null;
    updateInstallUI();
  });

  function hideModal(id) {
    const el = document.getElementById(id);
    const m = el && window.bootstrap && window.bootstrap.Modal.getInstance(el);
    if (m) m.hide();
  }

  function showInstallGuide() {
    const body = document.getElementById('nemoInstallBody');
    if (!body) return;
    if (installMode === 'inapp') {
      body.innerHTML =
        '<p class="mb-2">카카오톡·인스타그램 같은 앱 안 브라우저에서는 앱을 설치할 수 없습니다.</p>' +
        '<p class="mb-3">아래 버튼으로 기본 브라우저(크롬·사파리)에서 연 뒤, 다시 [앱으로 설치]를 눌러 주세요.</p>' +
        '<a class="btn btn-primary w-100" href="./go.html?u=' + encodeURIComponent(location.href) + '">기본 브라우저로 열기</a>';
    } else {
      body.innerHTML =
        '<ol class="mb-2 ps-3">' +
          '<li class="mb-1">화면 아래(아이패드는 위)의 <strong class="text-body">공유 버튼</strong>(네모에 위쪽 화살표)을 누릅니다.</li>' +
          '<li class="mb-1">목록에서 <strong class="text-body">홈 화면에 추가</strong>를 누릅니다.</li>' +
          '<li>오른쪽 위 <strong class="text-body">추가</strong>를 누르면 홈 화면에 아이콘이 생깁니다.</li>' +
        '</ol>' +
        '<p class="small mb-0">아이폰은 사파리(또는 iOS 16.4 이상의 크롬)에서만 홈 화면에 추가할 수 있습니다.</p>';
    }
    hideModal('nemoHelp');
    const el = document.getElementById('nemoInstall');
    if (el && window.bootstrap) window.bootstrap.Modal.getOrCreateInstance(el).show();
  }

  document.addEventListener('click', function (e) {
    const btn = e.target.closest && e.target.closest('[data-nemo-install]');
    if (!btn) return;
    e.preventDefault();
    // 모바일 메뉴에서 눌렀으면 펼친 메뉴를 닫음
    const menu = document.getElementById('mainNav');
    if (menu && menu.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    if (installMode === 'prompt' && installPrompt) {
      hideModal('nemoHelp');
      const p = installPrompt;
      // 설치 창은 한 번만 띄울 수 있음 → 결과와 상관없이 버튼을 숨기고, 브라우저가 다시 허락하면 다시 보임
      installPrompt = null;
      installMode = null;
      updateInstallUI();
      p.prompt();
    } else if (installMode === 'ios' || installMode === 'inapp') {
      showInstallGuide();
    }
  });

  // ===== 관리자 로그인 화면 =====
  let googleLoading = null; // 구글 로그인 스크립트 불러오기 (한 번만)

  function setLoginMsg(text, kind) {
    const el = document.getElementById('nemoLoginMsg');
    if (!el) return;
    el.textContent = text || '';
    el.className = 'small mt-3' + (text ? ' text-' + (kind || 'danger') : ' d-none');
  }

  // 로그인 상태에 맞춰 헤더 버튼·관리 도구 메뉴·로그인 레이어 내용을 바꿈
  function updateAuthUI() {
    const auth = readAuth();
    document.documentElement.classList.toggle('nemo-admin', !!auth);
    Array.prototype.forEach.call(document.querySelectorAll('[data-nemo-admin-only]'), function (el) {
      el.classList.toggle('d-none', !auth);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.nemo-login-btn'), function (btn) {
      btn.classList.toggle('btn-success', !!auth);
      btn.classList.toggle('btn-outline-secondary', !auth);
      const label = auth ? '로그인됨: ' + (auth.name || auth.email || '') + ' (계정 보기)' : '관리자 로그인';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
    const out = document.getElementById('nemoLoginOut');
    const inn = document.getElementById('nemoLoginIn');
    if (!out || !inn) return;
    out.classList.toggle('d-none', !!auth);
    inn.classList.toggle('d-none', !auth);
    document.getElementById('nemoLoginTitle').textContent = auth ? '👤 관리자 계정' : '👤 관리자 로그인';
    if (auth) {
      document.getElementById('nemoLoginName').textContent = auth.name || auth.email || '로그인됨';
      document.getElementById('nemoLoginEmail').textContent = auth.email && auth.email !== auth.name ? auth.email : '';
      const exp = new Date(auth.exp * 1000);
      document.getElementById('nemoLoginExp').textContent =
        exp.toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '까지 로그인 유지';
    }
  }

  // 구글 로그인 스크립트(GSI)를 처음 필요할 때만 불러옴
  function loadGoogle() {
    if (googleLoading) return googleLoading;
    googleLoading = new Promise(function (resolve, reject) {
      if (window.google && google.accounts && google.accounts.id) return resolve();
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { googleLoading = null; reject(new Error('load')); };
      document.head.appendChild(s);
    }).then(function () {
      google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: onGoogleCredential, auto_select: false });
    });
    return googleLoading;
  }

  // 레이어가 보인 뒤에 구글 버튼을 그림 (숨긴 상태에서 그리면 크기가 0이 될 수 있음)
  function renderGoogleButton() {
    if (readAuth() || isInApp) return;
    loadGoogle().then(function () {
      const box = document.getElementById('nemoGBtn');
      if (!box || readAuth()) return;
      box.textContent = '';
      google.accounts.id.renderButton(box, { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', locale: 'ko' });
    }, function () {
      setLoginMsg('구글 로그인을 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 다시 열어 주세요.');
    });
  }

  // 구글 로그인 성공 → n8n에서 허용 여부 확인 후 토큰 저장
  function onGoogleCredential(res) {
    setLoginMsg('확인 중…', 'body-secondary');
    fetch(N8N_BASE + LOGIN_PATH, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': '1' },
      body: JSON.stringify({ credential: res.credential })
    }).then(function (r) {
      if (r.status === 401) return setLoginMsg('사용이 허용되지 않은 계정입니다.');
      if (!r.ok) return setLoginMsg('로그인 서버 오류 (' + r.status + '). 잠시 후 다시 시도해 주세요.');
      return r.json().then(function (d) {
        if (!d || !d.token || !d.exp) return setLoginMsg('로그인 응답이 올바르지 않습니다.');
        try { localStorage.setItem(AUTH_KEY, JSON.stringify(d)); } catch (e) {
          return setLoginMsg('이 브라우저(시크릿 모드 등)에서는 로그인을 저장할 수 없습니다.');
        }
        setLoginMsg('');
        notifyAuth('');
        hideModal('nemoLogin');
      });
    }).catch(function () {
      setLoginMsg('로그인 서버에 연결할 수 없습니다. 서버(n8n)가 꺼져 있을 수 있습니다.');
    });
  }

  // 로그인 레이어 열기 (msg: 위에 보여 줄 안내 문구)
  function openLogin(msg) {
    const menu = document.getElementById('mainNav');
    if (menu && menu.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    hideModal('nemoHelp');
    updateAuthUI();
    setLoginMsg(msg || '', 'warning');
    const inApp = document.getElementById('nemoLoginInApp');
    if (inApp) {
      inApp.classList.toggle('d-none', !isInApp);
      document.getElementById('nemoLoginInAppLink').href = './go.html?u=' + encodeURIComponent(location.href);
    }
    const el = document.getElementById('nemoLogin');
    if (!el || !window.bootstrap) return;
    if (el.classList.contains('show')) return renderGoogleButton();
    el.addEventListener('shown.bs.modal', function onShown() {
      el.removeEventListener('shown.bs.modal', onShown);
      renderGoogleButton();
    });
    window.bootstrap.Modal.getOrCreateInstance(el).show();
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('[data-nemo-login]')) {
      e.preventDefault();
      openLogin();
    } else if (e.target.closest('[data-nemo-logout]')) {
      e.preventDefault();
      logout('');
      hideModal('nemoLogin');
    }
  });

  // 페이지에 [data-page-help] 요소가 있으면 그 내용으로 설명 팝업을 채움 (문서를 다 읽은 뒤)
  function fillHelp() {
    const body = document.getElementById('nemoHelpBody');
    if (!body) return;
    const parts = document.querySelectorAll('[data-page-help]');
    if (!parts.length) return;
    body.innerHTML = '';
    Array.prototype.forEach.call(parts, function (el, i) {
      const p = document.createElement('p');
      p.className = i === parts.length - 1 ? 'mb-0' : 'mb-2';
      p.innerHTML = el.innerHTML;
      body.appendChild(p);
    });
    // 설명 안의 같은 페이지 링크(#사용 안내 등)를 누르면 팝업을 닫고 그 위치로 이동
    // (data-bs-dismiss를 쓰면 Bootstrap이 링크의 href를 닫을 대상으로 착각하므로 직접 닫음)
    Array.prototype.forEach.call(body.querySelectorAll('a[href^="#"]'), function (a) {
      a.addEventListener('click', function (e) {
        const target = document.querySelector(a.getAttribute('href'));
        const modalEl = document.getElementById('nemoHelp');
        const modal = window.bootstrap && window.bootstrap.Modal.getInstance(modalEl);
        if (!target || !modal) return;
        e.preventDefault();
        // 팝업이 닫혀 스크롤 잠금이 풀린 뒤에 이동 (헤더가 고정이라 그만큼 띄움)
        modalEl.addEventListener('hidden.bs.modal', function onHidden() {
          modalEl.removeEventListener('hidden.bs.modal', onHidden);
          const header = document.querySelector('header');
          const top = target.getBoundingClientRect().top + window.pageYOffset - (header ? header.offsetHeight : 0) - 12;
          window.scrollTo(0, top);
        });
        modal.hide();
      });
    });
  }

  // ===== 푸터 =====
  // 푸터 '안내' 링크: 항목 추가는 여기서
  const FOOTER_INFO_ITEMS = [
    { page: 'privacy.html', href: './privacy.html', label: '개인정보 처리방침', strong: true },
    { href: 'https://github.com/nemo4/page/issues', label: '문의 (GitHub)', external: true }
  ];

  // 푸터 '안내' 링크 한 개 생성 (맨 아래 줄에 가로로 놓임, 현재 페이지면 aria-current 표시)
  function renderFooterLink(item) {
    const active = item.page === current;
    const cls = item.strong ? 'link-body-emphasis fw-semibold' : 'link-secondary';
    const ext = item.external
      ? ' <span aria-hidden="true">↗</span><span class="visually-hidden">(외부 사이트)</span>'
      : '';
    // 외부 링크(문의)는 새 탭으로 열어 작업 중인 페이지를 유지 (키즈 게임은 복귀 버튼이 있어 같은 탭 유지)
    const target = item.external && item.href.indexOf('github.com') !== -1 ? ' target="_blank" rel="noopener noreferrer"' : '';
    return '<a class="' + cls + ' link-underline-opacity-0 link-underline-opacity-75-hover" href="' + item.href + '"' +
      target + (active ? ' aria-current="page"' : '') + '>' + item.label + ext + '</a>';
  }

  // 푸터: 로고·소개 한 줄 + 안내 링크, 맨 아래 저작권 한 줄 (도구 목록은 헤더 메뉴·메인 화면에 있으므로 넣지 않음)
  const FOOTER_HTML =
    '<style>' +
      '.nemo-footer { position: relative; }' +
      // 맨 위 얇은 색 띠
      '.nemo-footer::before { content: ""; position: absolute; top: -1px; left: 0; right: 0; height: 2px;' +
        'background: linear-gradient(90deg, #4dabf7, #b197fc, #f783ac, #ffa94d); opacity: .6; }' +
    '</style>' +
    '<footer class="nemo-footer bg-body-tertiary py-4 text-body-secondary small">' +
      '<div class="container" style="max-width: 1060px;">' +
        '<div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 text-center text-md-start">' +
          '<a href="./" class="d-inline-flex align-items-center gap-2 text-decoration-none text-body-secondary">' +
            '<svg width="28" height="28" class="rounded border flex-shrink-0" aria-hidden="true"><use href="#nemo-logo" /></svg>' +
            '<span><strong class="text-body">NEMO</strong> · 가입 없이 내 기기에서 바로 쓰는 도구 모음</span>' +
          '</a>' +
          '<nav class="d-flex flex-wrap justify-content-center gap-3" aria-label="안내">' + FOOTER_INFO_ITEMS.map(renderFooterLink).join('') + '</nav>' +
        '</div>' +
        '<div class="mt-3 text-center text-md-start opacity-75" style="font-size: .75rem;">© ' + new Date().getFullYear() + ' NEMO Studio · No tracking</div>' +
      '</div>' +
    '</footer>';

  // 자리표시 태그(selector)를 html로 교체. 교체했으면 true
  function replaceSlot(selector, html) {
    const slot = document.querySelector(selector);
    if (!slot) return false;
    const tpl = document.createElement('div');
    tpl.innerHTML = html;
    const frag = document.createDocumentFragment();
    while (tpl.firstChild) frag.appendChild(tpl.firstChild);
    slot.parentNode.replaceChild(frag, slot);
    return true;
  }

  // 헤더: 스크립트가 <body> 맨 위에서 실행되므로 즉시 교체
  if (replaceSlot('nemo-header', HEADER_HTML)) bindMenuClose();
  // 로그인 표시 반영 + 만료 자동 로그아웃 예약
  notifyAuth('');

  // 푸터: 실행 시점엔 아직 파싱 전이므로 문서를 다 읽은 뒤 교체
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { replaceSlot('nemo-footer', isToolApp ? '' : FOOTER_HTML); fillHelp(); updateInstallUI(); });
  } else {
    // 도구 앱 모드에서는 푸터를 빼고 자리표시 태그만 없앰
    replaceSlot('nemo-footer', isToolApp ? '' : FOOTER_HTML);
    fillHelp();
    updateInstallUI();
  }

  // 모바일: 같은 페이지 안 앵커(#tools 등)를 누르면 펼쳐진 메뉴를 닫음
  // (Bootstrap은 defer로 로드되므로 클릭 시점에 확인)
  function bindMenuClose() {
    const menu = document.getElementById('mainNav');
    if (!menu) return; // 도구 앱 모드에는 메뉴가 없음
    menu.addEventListener('click', function (e) {
      const link = e.target.closest('a.nav-link');
      if (!link || !menu.classList.contains('show') || !window.bootstrap) return;
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  }
})();
