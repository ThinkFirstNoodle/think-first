// UI effects inspired by Magic UI, Aceternity UI and VengeanceUI, rewritten in plain JS.
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches, $$ = s => document.querySelectorAll(s);
  // Scroll progress
  const bar = document.createElement('div'); bar.className = 'vx-progress'; document.body.appendChild(bar);
  const prog = () => { const h = document.documentElement; bar.style.transform = 'scaleX(' + h.scrollTop / Math.max(1, h.scrollHeight - innerHeight) + ')'; };
  addEventListener('scroll', prog, { passive: true }); prog();
  // Border beam + spotlight + shimmer
  $$('.schools-cta').forEach(e => e.classList.add('vx-beam'));
  $$('.schools-cta, .c-cards > *, #faq details, .try-card, .gap-card, .ver').forEach(e => {
    e.classList.add('vx-spot');
    e.addEventListener('pointermove', ev => { const r = e.getBoundingClientRect(); e.style.setProperty('--mx', ev.clientX - r.left + 'px'); e.style.setProperty('--my', ev.clientY - r.top + 'px'); });
  });
  $$('header .pill.dl').forEach(e => e.classList.add('vx-shim'));
  if (calm) return;
  // Blur-fade headings, word by word
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vx-in'); io.unobserve(e.target); } }), { threshold: .4 });
  $$('section h2').forEach(h => {
    if (h.querySelector('svg,img')) return; let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'vx-w'; s.style.setProperty('--i', i++); s.textContent = w; f.append(s); } }); c.replaceWith(f); }
      else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
    walk(h); io.observe(h);
  });
  // Magnetic buttons
  if (fine) $$('.pill.dl, .ghost, .mas.big, .watch-link').forEach(b => {
    b.classList.add('vx-mag');
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .2 + 'px,' + (e.clientY - r.top - r.height / 2) * .3 + 'px)'; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  // Tennis-ball confetti when someone clicks Download
  $$('a[href*="apps.apple.com"]').forEach(a => a.addEventListener('click', e => {
    for (let k = 0; k < 14; k++) {
      const b = document.createElement('span'); b.className = 'vx-ball'; b.style.left = e.clientX + 'px'; b.style.top = e.clientY + 'px'; document.body.appendChild(b);
      const ang = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120;
      const an = b.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(calc(-50% + ' + Math.cos(ang) * d + 'px), calc(-50% + ' + (Math.sin(ang) * d + 80) + 'px)) scale(.4)', opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.4,1)' });
      an.onfinish = () => b.parentNode && b.parentNode.removeChild(b);
    }
  }));
})();
