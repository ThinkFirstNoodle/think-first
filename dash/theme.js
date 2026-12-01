// Think First dashboards: opening animation (once per browser session) and icon-rail tooltips.
(function () {
  let seen = false; try { seen = sessionStorage.getItem('tf-splash') === '1'; sessionStorage.setItem('tf-splash', '1'); } catch (e) {}
  if (!seen && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const s = document.createElement('div'); s.id = 'tfSplash';
    s.innerHTML = '<img src="/favicon.png" alt=""><div class="wipe"></div>';
    document.documentElement.appendChild(s);
    setTimeout(() => { s.style.opacity = '0'; setTimeout(() => s.remove(), 400); }, 1300);
  }
  const rail = () => document.querySelectorAll('body.rail .nav a').forEach((a) => { if (!a.dataset.tip) a.dataset.tip = a.textContent.trim().replace(/\s+\d+$/, ''); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rail); else rail();
})();
