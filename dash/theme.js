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

  /* ---------- page entrance + scroll reveal ---------- */
  const SEL = '.hero-g, .stats .kpi, .home-h, h1, .card, .ccard, .rb, .it, tbody tr, .tabs, .tbar, .hbs';
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' }) : null;
  function countUp(el) {
    const node = el.firstChild; if (!node || node.nodeType !== 3) return;
    const m = /^\s*(\$?)(\d[\d,]*)/.exec(node.nodeValue); if (!m) return;
    const end = +m[2].replace(/,/g, ''), comma = m[2].includes(',') || end >= 10000, t0 = performance.now(), dur = 1000;
    if (end < 2) return;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      node.nodeValue = node.nodeValue.replace(/^\s*\$?\d[\d,]*/, m[1] + (comma ? v.toLocaleString() : String(v))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function enter(app) {
    const delay = Math.max(0, splashUntil - Date.now() - 350);
    const els = [...app.querySelectorAll(SEL)].filter((e) => !e.closest('.modal') && e.offsetParent !== null);
    let i = 0;
    els.forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.top < innerHeight && i < 40) {
        e.animate([{ opacity: 0, transform: 'translateY(18px) scale(.985)' }, { opacity: 1, transform: 'none' }],
          { duration: 560, delay: delay + Math.min(i++ * 45, 700), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      } else if (io && !e.matches('tbody tr')) { e.classList.add('tf-rev'); io.observe(e); }
    });
    app.querySelectorAll('.hero-g').forEach((h) => { if (!h.querySelector('.sheen')) h.insertAdjacentHTML('afterbegin', '<span class="sheen"></span>'); });
    setTimeout(() => app.querySelectorAll('.stats .kpi .v').forEach(countUp), delay);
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
