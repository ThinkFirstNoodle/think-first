// Openings for the home page ("the chat") and the Schools page ("the chalkboard").
// The Families page keeps the Think First Family app's opening (intro.js).
// Each is about 3 seconds; click, tap, a key or scrolling skips it.
window.TFIntroPages = (function () {
  function shell(un, cls, extraCss) {
    var css = document.createElement('style');
    css.textContent = '.tfx{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;transition:opacity .45s ease,transform .45s ease}' +
      '.tfx.out{opacity:0;transform:scale(1.04);pointer-events:none}' +
      '.tfx-skip{position:absolute;bottom:22px;left:0;right:0;text-align:center;font:600 12px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;opacity:.6}' + extraCss;
    document.head.appendChild(css);
    var el = document.createElement('div'); el.className = 'tfx ' + cls; el.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(el); un();
    var timers = [], done = false, EV = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    function finish() {
      if (done) return; done = true; timers.forEach(clearTimeout);
      el.classList.add('out'); document.documentElement.style.overflow = '';
      setTimeout(function () { el.remove(); css.remove(); }, 480);
      EV.forEach(function (e) { removeEventListener(e, finish, true); });
    }
    EV.forEach(function (e) { addEventListener(e, finish, true); });
    return { el: el, at: function (ms, fn) { timers.push(setTimeout(function () { if (!done) fn(); }, ms)); }, finish: finish, q: function (s) { return el.querySelector(s); }, all: function (s) { return el.querySelectorAll(s); } };
  }
  function pop(letters) { return letters.split('').map(function (c, i) { return '<i style="--i:' + i + '">' + (c === ' ' ? '&nbsp;' : c) + '</i>'; }).join(''); }

  // ---------- Home: hyperspace tunnel through everything we've made, ending at Noodle ----------
  function home(un, still) { return un();
    var IMGS = ['families/app-activity.jpg', 'families/app-pair.jpg', 'tunnel/t1.jpg', 'families/app-signin.jpg', 'tunnel/t2.jpg', 'families/app-settings.jpg', 'tunnel/t3.jpg', 'tunnel/t4.jpg', 'tunnel/t5.jpg', 'families/iphone-app.png'];
    var S = shell(un, 'tfh',
      '.tfh{background:#1F1B16;perspective:700px;perspective-origin:50% 50%}' +
      '.tfh-world{position:absolute;left:50%;top:50%;transform-style:preserve-3d}' +
      '.tfh-card{position:absolute;left:0;top:0;border:3px solid #F7F3EA;border-radius:16px;background:#F7F3EA center/cover no-repeat;box-shadow:0 0 30px rgba(207,221,60,.25);will-change:transform,opacity}' +
      '.tfh-streak{position:absolute;left:0;top:0;width:3px;border-radius:3px;background:linear-gradient(#CFDD3C,transparent);will-change:transform,opacity}' +
      '.tfh-flash{position:absolute;inset:0;background:#F7F3EA;opacity:0;pointer-events:none}' +
      '.tfh-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;pointer-events:none}' +
      '.tfh-end .dog{width:min(300px,55vw)}.tfh-end .dog svg{width:100%;display:block}' +
      '.tfh-end h1{margin:18px 0 0;font:700 clamp(48px,9vw,96px)/1 -apple-system,"SF Pro Display",system-ui,sans-serif;letter-spacing:-.045em;color:#1F1B16}' +
      '.tfh-end h1 em{font-style:normal;background:linear-gradient(transparent 65%,#CFDD3C 65%,#CFDD3C 92%,transparent 92%)}' +
      '.tfh-end p{margin:12px 0 0;font:500 clamp(17px,2.4vw,22px) -apple-system,system-ui,sans-serif;color:#5E574C}');
    S.el.innerHTML = '<div class="tfh-world"></div><div class="tfh-flash"></div><div class="tfh-end"><div class="dog proud carry-ball">' + TF.dogSVG('proud', 'Noodle') + '</div><h1>Think <em>First</em></h1><p>Try first, then ask the AI.</p></div><div class="tfx-skip" style="color:#CFC7B8">Click to skip</div>';
    var world = S.q('.tfh-world'), flash = S.q('.tfh-flash'), end = S.q('.tfh-end');
    if (still) { S.el.style.background = '#F7F3EA'; end.style.opacity = 1; S.at(1300, S.finish); return; }
    var items = [], N = 22, DEPTH = 5200, R = Math.max(innerWidth, innerHeight) * 0.5;
    for (var i = 0; i < N; i++) {
      var c = document.createElement('div'); c.className = 'tfh-card';
      var w = 230 + (i % 3) * 40; c.style.width = w + 'px'; c.style.height = (w * (i % 2 ? 1.6 : 0.72)) + 'px';
      c.style.backgroundImage = 'url(' + IMGS[i % IMGS.length] + ')'; c.style.marginLeft = (-w / 2) + 'px';
      world.appendChild(c); items.push({ el: c, a: i / N * Math.PI * 2 * 3.1, r: R * (0.85 + (i % 4) * 0.15), z: -DEPTH * (i / N), card: true });
    }
    for (var j = 0; j < 60; j++) {
      var st = document.createElement('div'); st.className = 'tfh-streak'; st.style.height = (60 + Math.random() * 140) + 'px';
      world.appendChild(st); items.push({ el: st, a: Math.random() * Math.PI * 2, r: R * (0.3 + Math.random() * 1.2), z: -Math.random() * DEPTH, card: false });
    }
    var t0 = performance.now(), last = t0, dur = 3200, raf;
    function speed(t) { var k = t / dur; return 400 + 5200 * Math.sin(Math.min(1, k) * Math.PI * 0.92); } // accelerate, then ease
    function frame(now) {
      var t = now - t0, dt = Math.min(50, now - last) / 1000; last = now; var v = speed(t);
      items.forEach(function (it) {
        it.z += v * dt * (it.card ? 1 : 1.6);
        if (it.z > 600) it.z -= DEPTH;
        var x = Math.cos(it.a) * it.r, y = Math.sin(it.a) * it.r;
        var o = Math.max(0, Math.min(1, (it.z + DEPTH) / 900)) * (it.z > 300 ? Math.max(0, 1 - (it.z - 300) / 300) : 1);
        it.el.style.opacity = o.toFixed(3);
        it.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + it.z.toFixed(1) + 'px)' + (it.card ? ' rotateZ(' + ((it.a * 57.3) % 20 - 10).toFixed(1) + 'deg)' : ' rotateX(90deg)');
      });
      if (t < dur + 400) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    S.at(dur - 250, function () { flash.style.transition = 'opacity .25s ease-in'; flash.style.opacity = 1; });
    S.at(dur + 50, function () {
      world.style.display = 'none'; S.el.style.background = '#F7F3EA';
      flash.style.transition = 'opacity .5s ease-out'; flash.style.opacity = 0;
      end.style.transition = 'opacity .35s'; end.style.opacity = 1;
      var d = end.querySelector('.dog'); d.animate([{ transform: 'scale(.3) translateY(80px)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 650, easing: 'cubic-bezier(.3,1.5,.5,1)' });
      end.querySelector('h1').animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: 200, fill: 'both' });
      end.querySelector('p').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 450, fill: 'both' });
    });
    S.at(dur + 1900, function () { cancelAnimationFrame(raf); S.finish(); });
  }

  // ---------- Schools: the chalkboard ----------
  function school(un, still) {
    var cap = '<svg viewBox="0 0 60 44"><path d="M30 4 L58 16 L30 28 L2 16 Z" fill="#1F1B16" stroke="#F4EFE5" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 22 V32 C14 38 46 38 46 32 V22 L30 29 Z" fill="#1F1B16" stroke="#F4EFE5" stroke-width="1.5"/><path d="M30 16 L50 22 V34" stroke="#CFDD3C" stroke-width="2.4" fill="none"/><circle cx="50" cy="36" r="3" fill="#CFDD3C"/></svg>';
    var S = shell(un, 'tfs',
      '.tfs{background:#3A2E22}' +
      '.tfs-board{position:relative;width:min(900px,92vw);height:min(560px,76vh);border-radius:14px;background:radial-gradient(120% 90% at 40% 30%,#3F5E4B 0%,#2E4838 55%,#253B2E 100%);box-shadow:inset 0 0 0 10px #6B4A2E,inset 0 0 0 12px #4E3420,0 30px 70px rgba(0,0,0,.45);overflow:hidden;transform:scale(.96);opacity:0;transition:all .45s cubic-bezier(.3,1.3,.5,1)}' +
      '.tfs-board.in{transform:none;opacity:1}' +
      '.tfs-board:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.025) 0 2px,transparent 2px 9px);pointer-events:none}' +
      '.tfs-ledge{position:absolute;left:12px;right:12px;bottom:12px;height:16px;background:#5A3D25;border-top:2px solid #7A5535}' +
      '.tfs-chalk{position:absolute;bottom:26px;width:34px;height:8px;border-radius:3px;background:#F4EFE5}' +
      '.tfs-svg{position:absolute;left:0;right:0;top:20%;width:100%;height:30%;clip-path:inset(0 100% 0 0)}.tfs-svg.go{animation:tfsclip 1.5s cubic-bezier(.45,.1,.55,.95) forwards}@keyframes tfsclip{to{clip-path:inset(0 0 0 0)}}' +
      '.tfs-svg text{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-size:118px;fill:rgba(244,239,229,0);stroke:#F4EFE5;stroke-width:1.6;stroke-dasharray:900;stroke-dashoffset:900;stroke-linecap:round}' +
      '.tfs-svg.go text{animation:tfsw 1.6s ease-out forwards,tfsf .5s 1.35s forwards}' +
      '@keyframes tfsw{to{stroke-dashoffset:0}}@keyframes tfsf{to{fill:rgba(244,239,229,.92);stroke-width:.6}}' +
      '.tfs-tip{position:absolute;top:30%;width:14px;height:14px;border-radius:50%;background:#F4EFE5;box-shadow:0 0 14px 4px rgba(244,239,229,.55);opacity:0}.tfs-tip.go{animation:tfstip 1.5s cubic-bezier(.45,.1,.55,.95) forwards}@keyframes tfstip{0%{left:20%;opacity:1;transform:translateY(0)}20%{transform:translateY(-18px)}40%{transform:translateY(14px)}60%{transform:translateY(-12px)}80%{transform:translateY(10px)}99%{opacity:1}100%{left:80%;opacity:0}}' +
      '.tfs-svg .ul{stroke:#CFDD3C;stroke-width:7;stroke-linecap:round;fill:none;stroke-dasharray:700;stroke-dashoffset:700;opacity:.9}.tfs-svg.ul-go .ul{transition:stroke-dashoffset .45s ease-out;stroke-dashoffset:0}' +
      '.tfs-sub{position:absolute;left:0;right:0;top:53%;text-align:center;font:italic 400 clamp(24px,4vw,40px) "Iowan Old Style",Palatino,Georgia,serif;color:#E6EE8F;opacity:0;transform:translateY(8px);transition:all .4s;text-shadow:0 0 1px rgba(230,238,143,.6)}.tfs-sub.in{opacity:.95;transform:none}' +
      '.tfs-dust{position:absolute;width:6px;height:6px;border-radius:50%;background:rgba(244,239,229,.55);pointer-events:none;animation:tfsd .9s ease-out forwards}@keyframes tfsd{to{transform:translate(var(--x),var(--y));opacity:0}}' +
      '.tfs-dog{position:absolute;bottom:26px;left:-30%;width:min(170px,26vw);transition:left 1.1s cubic-bezier(.2,.8,.3,1)}.tfs-dog.in{left:9%}.tfs-dog svg{width:100%;display:block}' +
      '.tfs-live{position:absolute;right:6%;bottom:46px;display:flex;align-items:center;gap:9px;font:700 clamp(11px,1.6vw,14px)/1 ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#1F1B16;background:#CFDD3C;border:2px solid #1F1B16;border-radius:999px;padding:9px 14px;transform:scale(0) rotate(-6deg);transition:transform .4s cubic-bezier(.3,1.9,.5,1)}.tfs-live.in{transform:rotate(-4deg)}' +
      '.tfs-live i{width:9px;height:9px;border-radius:50%;background:#C9412E;animation:tfsl 1s infinite}@keyframes tfsl{50%{opacity:.3}}' +
      '.tfs-cap{position:absolute;width:56px;left:50%;top:50%;margin:-20px 0 0 -28px;opacity:0;pointer-events:none}.tfs-cap.go{animation:tfsc 1.4s cubic-bezier(.2,.7,.4,1) forwards}' +
      '@keyframes tfsc{0%{opacity:1;transform:translate(0,40px) rotate(0)}45%{opacity:1;transform:translate(var(--x),var(--y)) rotate(var(--r))}100%{opacity:0;transform:translate(calc(var(--x)*1.25),calc(var(--y) + 260px)) rotate(calc(var(--r)*2))}}' +
      '@media (max-width:640px){.tfs-svg{top:26%;height:22%}.tfs-svg text{font-size:132px}.tfs-board{height:62vh}.tfs-sub{top:50%}}');
    var caps = '';
    for (var n = 0; n < 9; n++) caps += '<div class="tfs-cap" style="--x:' + Math.round((n - 4) * 70 + (n % 2 ? 20 : -15)) + 'px;--y:-' + (170 + (n * 37) % 120) + 'px;--r:' + ((n % 2 ? 1 : -1) * (120 + n * 25)) + 'deg">' + cap + '</div>';
    S.el.innerHTML = '<div class="tfs-board"><svg class="tfs-svg" viewBox="0 0 900 170" preserveAspectRatio="xMidYMid meet"><text x="450" y="125" text-anchor="middle">Think First</text><path class="ul" d="M250 150 C380 140 520 158 650 144"/></svg>' +
      '<div class="tfs-tip"></div><div class="tfs-sub">for Schools</div><div class="tfs-ledge"></div><div class="tfs-chalk" style="right:18%"></div><div class="tfs-chalk" style="right:24%;width:22px;background:#E6EE8F"></div>' +
      '<div class="tfs-dog"><div class="dog run">' + TF.dogSVG('proud', 'Noodle', { accessory: 'glasses' }) + '</div></div>' +
      '<div class="tfs-live"><i></i>CLASS IS LIVE</div>' + caps + '</div><div class="tfx-skip" style="color:#E6DDCB">Click to skip</div>';
    var board = S.q('.tfs-board'), svg = S.q('.tfs-svg');
    if (still) { board.classList.add('in'); svg.classList.add('go', 'ul-go'); S.q('.tfs-sub').classList.add('in'); S.q('.tfs-live').classList.add('in'); S.q('.tfs-dog').classList.add('in'); S.at(1400, S.finish); return; }
    S.at(40, function () { board.classList.add('in'); });
    S.at(380, function () { svg.classList.add('go'); S.q('.tfs-tip').classList.add('go'); });
    // chalk dust while writing
    for (var d = 0; d < 16; d++) (function (d) {
      S.at(420 + d * 85, function () {
        var r = board.getBoundingClientRect(), p = document.createElement('i');
        p.className = 'tfs-dust'; p.style.left = (r.width * (.22 + .56 * d / 15)) + 'px'; p.style.top = (r.height * (.3 + (d % 3) * .05)) + 'px';
        p.style.setProperty('--x', (Math.random() * 30 - 15) + 'px'); p.style.setProperty('--y', (20 + Math.random() * 30) + 'px'); board.appendChild(p);
      });
    })(d);
    S.at(700, function () { S.q('.tfs-dog').classList.add('in'); });
    S.at(1750, function () { S.q('.tfs-dog .dog').className = 'dog proud'; });
    S.at(1800, function () { svg.classList.add('ul-go'); });
    S.at(2000, function () { S.q('.tfs-sub').classList.add('in'); });
    S.at(2250, function () { S.q('.tfs-live').classList.add('in'); });
    S.at(2450, function () { S.all('.tfs-cap').forEach(function (c, i) { setTimeout(function () { c.classList.add('go'); }, i * 40); }); });
    S.at(3900, S.finish);
  }
  return { home: home, school: school };
})();
