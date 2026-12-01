// Think First dashboards: opening animation (once per browser session), cards that slide in
// when you open a page, numbers that count up, and icon-rail tooltips.
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false; try { seen = sessionStorage.getItem('tf-splash') === '1'; sessionStorage.setItem('tf-splash', '1'); } catch (e) {}
  let splashUntil = 0;
  if (!seen && !calm) {
    const s = document.createElement('div'); s.id = 'tfSplash';
    s.innerHTML = '<img class="logo" src="/favicon.png" alt=""><div class="bar"><i></i></div><div class="wipe"></div>';
    document.documentElement.appendChild(s);
    splashUntil = Date.now() + 1900;
    setTimeout(() => { s.style.opacity = '0'; setTimeout(() => s.remove(), 500); }, 1900);
  }

  // Slide-in: only when a different page appears (not when the same page refreshes its numbers).
  const SEL = '.hero-g, .stats .kpi, .home-h, h1, .card, .ccard, .rb, .it, tbody tr, .tabs, .tbar';
  let lastKey = null;
  function countUp(el) {
    const m = /^(\d[\d,]*)/.exec(el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.nodeValue.trim() : '');
    if (!m) return;
    const end = +m[1].replace(/,/g, ''), node = el.firstChild, comma = m[1].includes(','), t0 = performance.now(), dur = 900;
    if (end < 2) return;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      node.nodeValue = node.nodeValue.replace(/^\s*\d[\d,]*/, comma ? v.toLocaleString() : String(v)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function enter(app) {
    const delay = Math.max(0, splashUntil - Date.now() - 300);
    const els = [...app.querySelectorAll(SEL)].filter((e) => !e.closest('.modal') && e.offsetParent !== null);
    els.slice(0, 40).forEach((e, i) => e.animate(
      [{ opacity: 0, transform: 'translateY(16px) scale(.985)' }, { opacity: 1, transform: 'none' }],
      { duration: 520, delay: delay + Math.min(i * 45, 700), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    setTimeout(() => app.querySelectorAll('.stats .kpi .v').forEach(countUp), delay);
  }
  function watch() {
    const rail = () => document.querySelectorAll('body.rail .nav a').forEach((a) => { if (!a.dataset.tip) a.dataset.tip = a.textContent.trim().replace(/\s+\d+$/, ''); });
    rail();
    const app = document.getElementById('app'); if (!app || calm) return;
    const key = () => { const h = app.querySelector('h1, .hero-g h1'); return location.hash + '|' + (h ? h.textContent.trim().slice(0, 60) : app.children.length); };
    new MutationObserver(() => { const k = key(); if (k === lastKey) return; lastKey = k; enter(app); }).observe(app, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();
