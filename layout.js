/*
 * NEMO 공통 레이아웃 (index.html / exif.html / camera.html 공용)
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
  const FOOTER_HTML =
    '<footer class="border-top bg-body-tertiary py-4 text-center text-body-secondary small">' +
      '<div class="container d-flex flex-column align-items-center gap-2">' +
        '<svg width="24" height="24" class="rounded border opacity-75" aria-hidden="true"><use href="#nemo-logo" /></svg>' +
        '<span>© NEMO Studio. All rights reserved.</span>' +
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
