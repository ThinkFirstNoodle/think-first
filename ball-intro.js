// Site opening, same as the dashboards: the tennis ball drops and bounces, its seam draws,
// "Think First" rises letter by letter, then the ball rolls to the logo corner and the page wipes in.
// Once per visit (browser session). Click, tap, a key or scrolling skips it. Reduce Motion: none.
(function () {
  var html = document.documentElement;
  var done = function () { html.classList.remove('tfi-pre'); };
  var seen = false; try { seen = sessionStorage.getItem('tf-site-intro') === '1'; sessionStorage.setItem('tf-site-intro', '1'); } catch (e) {}
  if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
  var dark = html.getAttribute('data-theme') === 'dark' || (!html.getAttribute('data-theme') && document.body && getComputedStyle(document.body).backgroundColor.replace(/\s/g, '') === 'rgb(0,0,0)');
  var paper = dark ? '#000' : (getComputedStyle(document.body).backgroundColor || '#F7F3EA');
  var css = document.createElement('style');
  css.textContent =
    '#tfBall{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(circle at 50% 50%,#1A5247 0%,#0B2E28 72%);transition:opacity .45s ease;overflow:hidden;cursor:pointer}' +
    '#tfBall::before,#tfBall::after{content:"";position:absolute;width:520px;height:520px;border-radius:50%;filter:blur(60px);opacity:.35;animation:tbBlob 6s ease-in-out infinite alternate}' +
    '#tfBall::before{background:#2E7D63;left:-120px;top:-160px}#tfBall::after{background:#3C6E5B;right:-140px;bottom:-200px;animation-delay:-3s}' +
    '#tfBall .bw{position:absolute;left:50%;top:46%;width:92px;height:92px;margin:-46px 0 0 -46px;z-index:2;animation:tbFly .6s 1.45s cubic-bezier(.7,0,.25,1) forwards}' +
    '#tfBall .b{width:100%;height:100%;display:block;filter:drop-shadow(0 0 30px rgba(207,221,60,.45));animation:tbDrop .8s cubic-bezier(.3,0,.3,1) both,tbRoll .6s 1.45s cubic-bezier(.7,0,.25,1) forwards}' +
    '#tfBall .seam{stroke-dasharray:1;stroke-dashoffset:1;animation:tbDraw .5s .55s ease-out forwards}' +
    '#tfBall .sh{position:absolute;left:50%;top:calc(46% + 54px);width:70px;height:10px;margin-left:-35px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(3px);animation:tbShadow .8s cubic-bezier(.3,0,.3,1) both,tbFade .2s 1.4s forwards}' +
    '#tfBall .ring{position:absolute;left:50%;top:46%;width:92px;height:92px;margin:-46px 0 0 -46px;border-radius:50%;border:2px solid rgba(207,221,60,.7);opacity:0;animation:tbRing .9s .62s ease-out forwards}' +
    '#tfBall .ring.r2{animation-delay:.8s;border-color:rgba(169,227,204,.6)}' +
    '#tfBall .w{position:absolute;left:0;right:0;top:calc(46% + 72px);text-align:center;font:700 26px/1 -apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif;letter-spacing:-.02em;color:#fff;animation:tbFade .25s 1.35s forwards}' +
    '#tfBall .w span{display:inline-block;opacity:0;transform:translateY(14px);animation:tbUp .45s cubic-bezier(.2,.9,.3,1.3) forwards}' +
    '#tfBall .wipe{position:absolute;inset:0;z-index:3;background:' + paper + ';clip-path:circle(0 at 52px 40px);animation:tbWipe .75s 1.95s cubic-bezier(.65,0,.2,1) forwards}' +
    '@keyframes tbDrop{0%{transform:translateY(-60vh) scale(.9)}55%{transform:translateY(0) scale(1.08,.9)}70%{transform:translateY(-26px) scale(.97,1.04)}85%{transform:translateY(0) scale(1.03,.97)}100%{transform:none}}' +
    '@keyframes tbShadow{0%{transform:scale(.2);opacity:0}55%{transform:scale(1.1);opacity:1}70%{transform:scale(.75)}100%{transform:none;opacity:1}}' +
    '@keyframes tbDraw{to{stroke-dashoffset:0}}@keyframes tbRing{0%{transform:scale(.9);opacity:.9}100%{transform:scale(2.6);opacity:0}}' +
    '@keyframes tbUp{to{opacity:1;transform:none}}@keyframes tbFly{to{left:52px;top:40px;width:36px;height:36px;margin:-18px 0 0 -18px}}' +
    '@keyframes tbRoll{to{transform:rotate(-360deg)}}@keyframes tbFade{to{opacity:0}}@keyframes tbBlob{to{transform:translate(80px,60px) scale(1.15)}}' +
    '@keyframes tbWipe{0%{clip-path:circle(0 at 52px 40px)}30%{clip-path:circle(60px at 52px 40px)}100%{clip-path:circle(160% at 52px 40px)}}';
  document.head.appendChild(css);
  var el = document.createElement('div'); el.id = 'tfBall'; el.setAttribute('aria-hidden', 'true');
  var word = 'Think First'.split('').map(function (c, i) { return '<span style="animation-delay:' + (0.55 + i * 0.04) + 's">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('');
  el.innerHTML = '<div class="sh"></div><div class="ring"></div><div class="ring r2"></div>' +
    '<div class="bw"><svg class="b" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#CFDD3C" stroke="#1F1B16" stroke-width="6"/><path class="seam" pathLength="1" d="M18 40 q32 22 64 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></svg></div>' +
    '<div class="w">' + word + '</div><div class="wipe"></div>';
  html.appendChild(el);
  done(); // the page can show now: the intro covers it
  var ended = false;
  var end = function () { if (ended) return; ended = true; el.style.opacity = '0'; setTimeout(function () { el.remove(); css.remove(); }, 480); ['click', 'keydown', 'wheel', 'touchstart'].forEach(function (e) { removeEventListener(e, end, true); }); };
  setTimeout(end, 2650);
  ['click', 'keydown', 'wheel', 'touchstart'].forEach(function (e) { addEventListener(e, end, { capture: true, passive: true }); });
})();
