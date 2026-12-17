/*
 * NEMO 공통 레이아웃 (index.html / exif.html / camera.html / privacy.html 공용)
 * - 헤더 메뉴, 푸터, 로고 SVG 심볼은 이 파일에서만 수정합니다.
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

  // 메뉴 목록: 항목 추가/순서 변경은 여기서만 합니다.
  // page: 현재 페이지 판별용 파일명 / external: 다른 사이트로 이동하는 링크
  const NAV_ITEMS = [
    { page: 'index.html', href: './', label: '탈출 링크' },
    { page: 'exif.html', href: './exif.html', label: '메타데이터' },
    { page: 'camera.html', href: './camera.html', label: '이미지 편집' },
    // 별도 저장소(nemo4/kids-game) GitHub Pages, 게임 쪽에 허브 복귀 버튼이 있어 같은 탭으로 엶
    { href: 'https://nemo4.github.io/kids-game/', label: '키즈 게임', external: true },
    { href: './#roadmap', indexHref: '#roadmap', label: '도구 목록' }
  ];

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

  function renderItem(item) {
    const active = item.page === current;
    // 메인에서는 같은 문서 안 앵커로 이동(새로고침 방지), 다른 페이지에서는 메인으로 이동
    const href = isIndex && item.indexHref ? item.indexHref : item.href;
    const attrs = [
      'class="nav-link' + (active ? ' active' : '') + '"',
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
      '<nav class="navbar navbar-expand-md py-2">' +
        '<div class="container" style="max-width: 920px;">' +
          '<a href="./" class="navbar-brand d-flex align-items-center gap-2">' +
            '<svg width="32" height="32" class="rounded border" aria-hidden="true"><use href="#nemo-logo" /></svg>' +
            '<span class="lh-1">' +
              '<strong class="d-block fs-6">NEMO</strong>' +
              '<small class="text-body-secondary fs-6" style="--bs-text-opacity: .75; font-size: .7rem !important;">UTILITY HUB</small>' +
            '</span>' +
          '</a>' +
          '<div class="d-flex align-items-center gap-2 order-md-3">' +
            '<span class="badge rounded-pill text-bg-success bg-opacity-25 text-success-emphasis border border-success-subtle">● READY</span>' +
            '<button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="메뉴 열기">' +
              '<span class="navbar-toggler-icon"></span>' +
            '</button>' +
          '</div>' +
          '<div class="collapse navbar-collapse order-md-2" id="mainNav">' +
            '<ul class="navbar-nav ms-md-4 gap-md-1">' + NAV_ITEMS.map(renderItem).join('') + '</ul>' +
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

  // 푸터 '도구' 목록은 헤더 메뉴(NAV_ITEMS)를 재사용 (앵커 메뉴인 '도구 목록'은 제외)
  const FOOTER_TOOL_ITEMS = NAV_ITEMS.filter(function (item) { return item.page || item.external; });

  const PRIVACY_BADGE_CLASS = 'badge rounded-pill bg-success bg-opacity-10 text-success-emphasis border border-success-subtle fw-normal px-3 py-2';

  const FOOTER_HTML =
    '<footer class="border-top bg-body-tertiary pt-4 pb-3 text-body-secondary small">' +
      '<div class="container" style="max-width: 920px;">' +
        // 개인정보 안내 문구
        '<div class="d-flex flex-wrap justify-content-center gap-2 mb-4">' +
          '<span class="' + PRIVACY_BADGE_CLASS + '">🔒 회원가입·쿠키·추적 없음</span>' +
          '<span class="' + PRIVACY_BADGE_CLASS + '">📱 이미지는 기기 안에서만 처리</span>' +
        '</div>' +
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

  // 모바일: 같은 페이지 안 앵커(#roadmap 등)를 누르면 펼쳐진 메뉴를 닫음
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
