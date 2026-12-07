/* 슬라이드 엔진
   - 1920×1080 무대를 창에 맞춰 확대 · 축소
   - ← → · PageUp/Down · Space · 휠 · 스와이프로 이동, 주소에 쪽 번호(#7)
   - T: 목차, F: 전체 화면, ?clean: 조작 막대 숨김(캡처용)
   - ?export: 모든 장을 마지막 모습으로 쌓기(PDF · PNG 내보내기용), &print면 인쇄 창 열기 */
(function () {
  'use strict';
  const root = document.documentElement;
  const VERSION = root.dataset.version;
  const qs = new URLSearchParams(location.search);
  const EXPORT = qs.has('export');
  const CLEAN = qs.has('clean');
  const meta = PF.meta[VERSION];
  const slides = PF.build(VERSION);
  const total = slides.length;
  const app = document.getElementById('app');
  const pad = (n) => String(n).padStart(2, '0');
  const pct = (i) => ((i + 1) / total) * 100;

  function linksHTML(links) {
    if (!links || !links.length) return '';
    return links.map(([t, href]) => `<a href="${href}" target="_blank" rel="noopener">${t}</a>`).join('');
  }

  function slideHTML(s, i) {
    return `<section class="slide ${s.cls || ''}" data-index="${i}" aria-label="${pad(i + 1)} ${s.label}">
      ${s.html}
      <footer class="ft">
        <span class="ft-name">CHOI JUYEON · ${meta.footer}</span>
        <span class="ft-links">${linksHTML(s.links)}</span>
        <span class="ft-page"><b>${pad(i + 1)}</b> / ${pad(total)}</span>
        <span class="ft-track"><i style="width:${pct(i).toFixed(2)}%"></i>
          <span class="ft-kid" style="left:${pct(i).toFixed(2)}%"><span class="run sprite"></span><span class="stand"></span></span>
        </span>
      </footer>
    </section>`;
  }

  document.title = meta.title;

  /* ---------- 내보내기 모드 ---------- */
  if (EXPORT) {
    root.classList.add('is-export');
    app.innerHTML = `<div class="export">${slides.map(slideHTML).join('')}</div>`;
    app.querySelectorAll('.slide').forEach((el) => el.classList.add('is-active'));
    if (qs.has('print')) {
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => window.print(), 600));
    }
    window.PF_READY = true;
    return;
  }

  /* ---------- 라이브 모드 ---------- */
  if (CLEAN) root.classList.add('clean');
  app.innerHTML = `
    <div class="viewport"><div class="stage">${slides.map(slideHTML).join('')}</div></div>
    <nav class="hud" aria-label="슬라이드 조작">
      <button data-act="prev" aria-label="이전">‹</button>
      <span class="pg"></span>
      <button data-act="next" aria-label="다음">›</button>
      <button data-act="toc">목차</button>
      <a class="sw" href="${meta.other.href}">${meta.other.label}</a>
      <a href="?export&print" target="_blank" rel="noopener">PDF 저장</a>
    </nav>
    <div class="toc" role="dialog" aria-label="목차"><div class="toc-in"><h3>${meta.title}</h3>
      ${slides.map((s, i) => `<button data-go="${i}"><b>${pad(i + 1)}</b>${s.label}</button>`).join('')}
    </div></div>`;

  const stage = app.querySelector('.stage');
  const els = [...stage.querySelectorAll('.slide')];
  const hud = app.querySelector('.hud');
  const pg = hud.querySelector('.pg');
  const toc = app.querySelector('.toc');
  let cur = -1;

  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px, ${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
  }

  /* 숫자 올라가기 — 마지막 값은 이미 글자로 들어 있다 */
  function countUp(scope) {
    scope.querySelectorAll('[data-count]').forEach((el) => {
      const final = el.textContent;
      const m = final.match(/-?[\d,]*\.?\d+/);
      if (!m) return;
      const raw = m[0];
      const to = parseFloat(raw.replace(/,/g, ''));
      const dec = (raw.split('.')[1] || '').length;
      const comma = raw.includes(',');
      const delay = parseFloat(el.dataset.count || '0.3') * 1000;
      const dur = 1300;
      el.textContent = final.replace(raw, (0).toFixed(dec));
      const t0 = performance.now() + delay;
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / dur));
        const e = 1 - Math.pow(1 - p, 3);
        let v = (to * e).toFixed(dec);
        if (comma) v = Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
        el.textContent = final.replace(raw, v);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = final;
      };
      requestAnimationFrame(step);
    });
  }

  /* 바닥 진행선의 캐릭터가 이전 쪽 위치에서 지금 쪽 위치까지 달려온다 */
  function runKid(el, from, to) {
    const kid = el.querySelector('.ft-kid');
    if (!kid || from === to) return;
    kid.style.transition = 'none';
    kid.style.left = `${pct(from)}%`;
    kid.style.transform = `translateX(-50%) scaleX(${to < from ? -1 : 1})`;
    kid.classList.add('is-running');
    void kid.offsetWidth;
    const dist = Math.abs(to - from);
    const dur = Math.min(1.6, 0.5 + dist * 0.12);
    kid.style.transition = `left ${dur}s cubic-bezier(.35,.1,.35,1)`;
    kid.style.left = `${pct(to)}%`;
    clearTimeout(kid._t);
    kid._t = setTimeout(() => { kid.classList.remove('is-running'); kid.style.transform = 'translateX(-50%)'; }, dur * 1000);
  }

  function go(i, push = true) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === cur) return;
    const prev = cur;
    if (prev >= 0) {
      const p = els[prev];
      p.classList.remove('is-active');
      p.classList.add('is-leaving');
      setTimeout(() => p.classList.remove('is-leaving'), 520);
    }
    const el = els[i];
    el.classList.remove('is-leaving', 'is-active');
    void el.offsetWidth; // 애니메이션을 처음부터 다시
    el.classList.add('is-active');
    countUp(el);
    runKid(el, prev < 0 ? i : prev, i);
    cur = i;
    pg.textContent = `${pad(i + 1)} / ${pad(total)}`;
    toc.querySelectorAll('button').forEach((b) => b.classList.toggle('on', +b.dataset.go === i));
    if (push) history.replaceState(null, '', `#${i + 1}`);
  }

  /* 달리기 스프라이트 프레임: 8열 × 4행 중 30프레임 */
  let frame = 0;
  setInterval(() => {
    frame = (frame + 1) % 30;
    root.style.setProperty('--sx', `${((frame % 8) / 7) * 100}%`);
    root.style.setProperty('--sy', `${(Math.floor(frame / 8) / 3) * 100}%`);
  }, 1000 / 22);

  /* 입력 */
  const next = () => go(cur + 1);
  const prev = () => go(cur - 1);
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (toc.classList.contains('is-open')) { if (k === 'Escape' || k === 't' || k === 'T') toc.classList.remove('is-open'); return; }
    if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(total - 1);
    else if (k === 't' || k === 'T') toc.classList.add('is-open');
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen(); }
  });
  let wheelLock = 0, acc = 0;
  addEventListener('wheel', (e) => {
    if (toc.classList.contains('is-open')) return;
    e.preventDefault();
    const now = Date.now();
    if (now < wheelLock) return;
    acc += e.deltaY + e.deltaX;
    if (Math.abs(acc) > 50) { acc > 0 ? next() : prev(); acc = 0; wheelLock = now + 750; }
  }, { passive: false });
  let tx = null;
  addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    tx = null;
  });
  hud.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'prev') prev();
    if (act === 'next') next();
    if (act === 'toc') toc.classList.add('is-open');
  });
  toc.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (b) { go(+b.dataset.go); toc.classList.remove('is-open'); }
    else if (e.target === toc) toc.classList.remove('is-open');
  });
  let idle;
  const wake = () => { hud.classList.remove('is-idle'); clearTimeout(idle); idle = setTimeout(() => hud.classList.add('is-idle'), 2200); };
  addEventListener('mousemove', wake);
  addEventListener('resize', fit);
  addEventListener('hashchange', () => go((parseInt(location.hash.slice(1), 10) || 1) - 1, false));

  fit();
  wake();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1, false);
  window.PF_READY = true;
})();
