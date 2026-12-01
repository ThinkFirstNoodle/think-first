// Think First dashboards: opening animation (once per browser session), cards that slide in
// when you open a page or scroll to them, numbers that count up, click ripples, a spotlight
// that follows the mouse on cards, and icon-rail tooltips.
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false; try { seen = sessionStorage.getItem('tf-splash') === '1'; sessionStorage.setItem('tf-splash', '1'); } catch (e) {}
  let splashUntil = 0;
  if (!seen && !calm) {
    const s = document.createElement('div'); s.id = 'tfSplash';
    const word = 'Think First'.split('').map((c, i) => `<span style="animation-delay:${0.55 + i * 0.04}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    s.innerHTML = `<div class="shadow"></div><div class="ring"></div><div class="ring r2"></div>
      <div class="ballw"><svg class="ball" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#CFDD3C" stroke="#1F1B16" stroke-width="6"/><path class="seam" pathLength="1" d="M18 40 q32 22 64 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></svg></div>
      <div class="word">${word}</div><div class="wipe"></div>`;
    document.documentElement.appendChild(s);
    splashUntil = Date.now() + 2600;
    setTimeout(() => { s.style.opacity = '0'; setTimeout(() => s.remove(), 500); }, 2600);
  }


  // Shared line icons for quick actions and list tiles: TFI.name
  const I = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  window.TFI = {
    plus: I('<path d="M12 5v14M5 12h14"/>'), search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    book: I('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>'), eye: I('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    play: I('<path d="M7 5v14l12-7z"/>'), stop: I('<rect x="6" y="6" width="12" height="12" rx="2"/>'), copy: I('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>'),
    screen: I('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'), msg: I('<path d="M4 5h16v11H8l-4 4z"/>'), edit: I('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    users: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M17 11.5a3 3 0 1 0-1-5.8M17.5 14.6c2.3.2 3.5 1.8 4 4.4"/>'),
    link: I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'), check: I('<path d="m5 12 4.5 4.5L19 7"/>'),
    doc: I('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'), card: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>'),
    inbox: I('<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>'), mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), alert: I('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'), moon: I('<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>'),
    bolt: I('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'), brain: I('<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>'),
    download: I('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>'), school: I('<path d="M3 10 12 4l9 6"/><path d="M5 10v9h14v-9"/><path d="M10 19v-5h4v5"/>'),
  };
  // Quick-action buttons can press another button (data-proxy), focus a field (data-focus) or scroll to something (data-scroll).
  document.addEventListener('click', (e) => {
    const q = e.target.closest && e.target.closest('[data-proxy],[data-focus],[data-scroll]'); if (!q) return;
    const id = q.dataset.proxy || q.dataset.focus || q.dataset.scroll, el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (q.dataset.proxy) el.click(); else if (q.dataset.focus) { el.hidden = false; el.focus(); } else el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------- page entrance + scroll reveal ---------- */
  const SEL = '.hero-g, .qa, .stats .kpi, .home-h, h1, .card, .ccard, .rb, .it, tbody tr, .tabs, .tbar, .hbs';
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' }) : null;
  function countUp(el) {
    const node = el.firstChild; if (!node || node.nodeType !== 3 || el.dataset.counting) return;
    const orig = node.nodeValue, m = /^(\s*\$?)(\d[\d,]*)/.exec(orig); if (!m) return;
    const end = +m[2].replace(/,/g, ''), comma = m[2].includes(',') || end >= 10000, rest = orig.slice(m[0].length), dur = 1000;
    if (end < 2) return;
    el.dataset.counting = '1';
    let t0 = null;
    const step = (t) => {
      if (!node.isConnected) return;
      if (t0 === null) t0 = t; // start from the first frame, so the value never goes below 0
      const p = Math.max(0, Math.min(1, (t - t0) / dur)), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      node.nodeValue = p < 1 ? m[1] + (comma ? v.toLocaleString() : String(v)) + rest : orig; // always end on the real text
      if (p < 1) requestAnimationFrame(step); else delete el.dataset.counting;
    };
    requestAnimationFrame(step);
  }
  let shown = false; // first page: full entrance; later page switches: a quick, light fade
  function enter(app) {
    const first = !shown; shown = true;
    const delay = Math.max(0, splashUntil - Date.now() - 350);
    const els = [...app.querySelectorAll(SEL)].filter((e) => !e.closest('.modal') && e.offsetParent !== null);
    let i = 0;
    els.forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.top < innerHeight && i < 40) {
        e.animate(first ? [{ opacity: 0, transform: 'translateY(18px) scale(.985)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
          first ? { duration: 560, delay: delay + Math.min(i++ * 45, 700), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' } : { duration: 220, delay: Math.min(i++ * 15, 120), easing: 'ease-out', fill: 'backwards' });
      } else if (io && !e.matches('tbody tr')) { e.classList.add('tf-rev'); io.observe(e); }
    });
    app.querySelectorAll('.hero-g').forEach((h) => { if (!h.querySelector('.sheen')) h.insertAdjacentHTML('afterbegin', '<span class="sheen"></span>'); });
    if (first) setTimeout(() => app.querySelectorAll('.stats .kpi .v').forEach(countUp), delay);
  }

  /* ---------- little touches ---------- */
  function touches() {
    // click ripple on buttons
    document.addEventListener('pointerdown', (e) => {
      const b = e.target.closest && e.target.closest('.btn, .cls, .seg button, .tabs button'); if (!b || calm) return;
      const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement('span');
      s.className = 'tf-rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      b.style.overflow = 'hidden'; b.appendChild(s); setTimeout(() => s.remove(), 600);
    });
    // spotlight that follows the mouse on cards and tiles
    document.addEventListener('pointermove', (e) => {
      const c = e.target.closest && e.target.closest('.card, .stats .kpi, .ccard'); if (!c) return;
      const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
    }, { passive: true });
    document.addEventListener('pointerout', (e) => { const c = e.target.closest && e.target.closest('.card, .stats .kpi, .ccard'); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--mx'); c.style.removeProperty('--my'); } });
  }

  function watch() {
    document.querySelectorAll('body.rail .nav a').forEach((a) => { if (!a.dataset.tip) a.dataset.tip = a.textContent.trim().replace(/\s+\d+$/, ''); });
    const app = document.getElementById('app'); if (!app || calm) return;
    touches();
    let lastKey = null;
    const key = () => { const h = app.querySelector('h1'); return h ? h.textContent.trim().slice(0, 60) : String(app.children.length); };
    if (app.querySelector('h1')) { lastKey = key(); enter(app); } // page already drawn before this ran
    new MutationObserver(() => { const k = key(); if (k === lastKey) return; lastKey = k; enter(app); }).observe(app, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();
