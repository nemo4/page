/*
 * NEMO 공통 레이아웃 (index.html / link.html / qr.html / json.html / chat.html / radio.html / exif.html / camera.html / privacy.html 공용)
 * - 도구 목록(TOOLS), 헤더 메뉴, 푸터, 로고 SVG 심볼은 이 파일에서만 수정합니다.
 * - 새 도구 추가: 페이지를 만들고 아래 TOOLS 배열에 한 줄만 추가하면
 *   메인 카드·헤더 메뉴·푸터에 자동으로 반영됩니다.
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
      desc: '저장한 라디오 스트림을 듣거나, 크롬에서 구글 홈 스피커로 보내 재생합니다.'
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
    .map(function (t) { return { page: t.page, href: t.href, label: t.name, external: t.external }; })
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

  // 메인(index.html)에서 쓰도록 공개
  window.NEMO_HUB = {
    tools: TOOLS,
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
    return '<li class="nav-item"><a ' + attrs.join(' ') + '>' + label + '</a></li>';
  }

  const HEADER_HTML =
    LOGO_SYMBOL +
    '<header class="sticky-top border-bottom bg-body-tertiary">' +
      '<nav class="navbar navbar-expand-lg py-2">' +
        '<div class="container" style="max-width: 1060px;">' +
          '<a href="./" class="navbar-brand d-flex align-items-center gap-2">' +
            '<svg width="32" height="32" class="rounded border" aria-hidden="true"><use href="#nemo-logo" /></svg>' +
            '<span class="lh-1">' +
              '<strong class="d-block fs-6">NEMO</strong>' +
              '<small class="text-body-secondary fs-6" style="--bs-text-opacity: .75; font-size: .7rem !important;">UTILITY HUB</small>' +
            '</span>' +
          '</a>' +
          '<div class="d-flex align-items-center gap-2 order-lg-3">' +
            '<button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="메뉴 열기">' +
              '<span class="navbar-toggler-icon"></span>' +
            '</button>' +
          '</div>' +
          '<div class="collapse navbar-collapse order-lg-2" id="mainNav">' +
            '<ul class="navbar-nav ms-lg-4 gap-lg-1">' + NAV_ITEMS.map(renderItem).join('') + '</ul>' +
          '</div>' +
        '</div>' +
      '</nav>' +
    '</header>';

  // ===== 푸터 =====
  // 푸터 '안내' 링크: 항목 추가는 여기서
  const FOOTER_INFO_ITEMS = [
    { page: 'privacy.html', href: './privacy.html', label: '개인정보 처리방침', strong: true },
    { href: 'https://github.com/nemo4/page/issues', label: '문의 (GitHub)', external: true }
  ];

  // 푸터 링크 한 줄 생성 (현재 페이지면 aria-current 표시)
  function renderFooterLink(item) {
    const active = item.page === current;
    const cls = item.strong ? 'link-body-emphasis fw-semibold' : 'link-secondary';
    const ext = item.external
      ? ' <span aria-hidden="true">↗</span><span class="visually-hidden">(외부 사이트)</span>'
      : '';
    // 외부 링크(문의)는 새 탭으로 열어 작업 중인 페이지를 유지 (키즈 게임은 복귀 버튼이 있어 같은 탭 유지)
    const target = item.external && item.href.indexOf('github.com') !== -1 ? ' target="_blank" rel="noopener noreferrer"' : '';
    return '<li><a class="' + cls + ' link-underline-opacity-0 link-underline-opacity-75-hover" href="' + item.href + '"' +
      target + (active ? ' aria-current="page"' : '') + '>' + item.label + ext + '</a></li>';
  }

  // 푸터 '도구' 목록은 TOOLS 전체를 그대로 사용 (헤더에 안 보이는 도구도 포함)
  const FOOTER_TOOL_ITEMS = TOOLS.map(function (t) {
    return { page: t.page, href: t.href, label: t.name, external: t.external };
  });

  const FOOTER_HTML =
    '<footer class="border-top bg-body-tertiary pt-4 pb-3 text-body-secondary small">' +
      '<div class="container" style="max-width: 1060px;">' +
        '<div class="row g-4 mb-3">' +
          // 소개
          '<div class="col-12 col-md-5">' +
            '<div class="d-flex align-items-center gap-2 mb-2">' +
              '<svg width="28" height="28" class="rounded border" aria-hidden="true"><use href="#nemo-logo" /></svg>' +
              '<strong class="text-body">NEMO UTILITY HUB</strong>' +
            '</div>' +
            '<p class="mb-0">설치·가입 없이 브라우저에서 바로 쓰는<br>개인용 유틸리티 모음입니다.</p>' +
          '</div>' +
          // 도구
          '<div class="col-6 col-md-4">' +
            '<div class="fw-semibold text-body mb-2">도구</div>' +
            '<ul class="list-unstyled d-grid gap-1 mb-0">' + FOOTER_TOOL_ITEMS.map(renderFooterLink).join('') + '</ul>' +
          '</div>' +
          // 안내
          '<div class="col-6 col-md-3">' +
            '<div class="fw-semibold text-body mb-2">안내</div>' +
            '<ul class="list-unstyled d-grid gap-1 mb-0">' + FOOTER_INFO_ITEMS.map(renderFooterLink).join('') + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="border-top pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-1">' +
          '<span>© ' + new Date().getFullYear() + ' NEMO Studio. All rights reserved.</span>' +
          '<span class="opacity-75">Made with plain HTML · No tracking</span>' +
        '</div>' +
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

  // 푸터: 실행 시점엔 아직 파싱 전이므로 문서를 다 읽은 뒤 교체
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { replaceSlot('nemo-footer', FOOTER_HTML); });
  } else {
    replaceSlot('nemo-footer', FOOTER_HTML);
  }

  // 모바일: 같은 페이지 안 앵커(#tools 등)를 누르면 펼쳐진 메뉴를 닫음
  // (Bootstrap은 defer로 로드되므로 클릭 시점에 확인)
  function bindMenuClose() {
    const menu = document.getElementById('mainNav');
    menu.addEventListener('click', function (e) {
      const link = e.target.closest('a.nav-link');
      if (!link || !menu.classList.contains('show') || !window.bootstrap) return;
      window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  }
})();
