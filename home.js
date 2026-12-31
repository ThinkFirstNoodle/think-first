// Homepage: sticker hero, the AI window coming apart, fetch, dress-up.
(function () {
  'use strict';
  var TF = window.TF, root = document.documentElement, motion = root.classList.contains('motion');
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); }, lerp = function (a, b, t) { return a + (b - a) * t; };
  var inOut = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, outExpo = function (t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); };
  var isSmall = function () { return innerWidth <= 820; };
  TF.FURS = {
    golden: { name: 'Golden', fur: '#E2B574', ear: '#8E5B2C', belly: '#F4DDB5' }, chocolate: { name: 'Chocolate', fur: '#9A6644', ear: '#55331F', belly: '#D9B48F' },
    cream: { name: 'Cream', fur: '#F2E3C4', ear: '#C7A06B', belly: '#FBF3E2' }, grey: { name: 'Grey', fur: '#BDB8B1', ear: '#6E6862', belly: '#E4E0DA' },
    black: { name: 'Black', fur: '#4A4440', ear: '#2A2522', belly: '#857B72' }, ginger: { name: 'Ginger', fur: '#E39A55', ear: '#A5571F', belly: '#F6D2A8' }
  };
  var st = document.createElement('style'); st.textContent = TF.DOG_CSS + '.dog{display:block}'; document.head.appendChild(st);
  var draw = function (el, mood, look) { el.innerHTML = TF.dogSVG(mood || 'proud', 'Noodle the dog', look || {}); };
  ['#navDog', '#showDog', '#runner', '#lapDog'].forEach(function (s) { draw($(s)); });

  /* ---------- Stickers: drawings with a white die-cut edge ---------- */
  var BALLS = {
      tennis: { name: 'tennis ball', svg: '<circle cx="50" cy="50" r="46" fill="#CFDD3C" stroke="#1D1D1F" stroke-width="3"/><path d="M14 30 C38 46 38 66 18 82 M86 18 C62 34 62 58 84 74" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' },
      basketball: { name: 'basketball', svg: '<circle cx="50" cy="50" r="46" fill="#E8833A" stroke="#1D1D1F" stroke-width="3"/><path d="M50 4 V96 M4 50 H96 M19 15 C39 35 39 65 19 85 M81 15 C61 35 61 65 81 85" fill="none" stroke="#1D1D1F" stroke-width="3"/>' },
      volleyball: { name: 'volleyball', svg: '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#1D1D1F" stroke-width="3"/><path d="M50 50 C50 30 62 15 78 11 A46 46 0 0 1 96 50 C80 48 64 50 50 50Z" fill="#F2C230"/><path d="M50 50 C33 60 16 58 6 46 A46 46 0 0 0 30 91 C40 78 46 64 50 50Z" fill="#2F5BD3"/><path d="M50 50 C50 30 62 15 78 11 M50 50 C33 60 16 58 6 46 M50 50 C63 64 66 82 58 95" fill="none" stroke="#1D1D1F" stroke-width="3"/><circle cx="50" cy="50" r="46" fill="none" stroke="#1D1D1F" stroke-width="3"/>' },
      soccer: { name: 'football', svg: '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#1D1D1F" stroke-width="3"/><path d="M50 33 L66 45 L60 64 L40 64 L34 45Z" fill="#1D1D1F"/><path d="M50 33 V12 M66 45 L86 38 M60 64 L72 82 M40 64 L28 82 M34 45 L14 38" stroke="#1D1D1F" stroke-width="3"/><path d="M38 6 L50 12 L62 6 Q50 3 38 6Z M90 30 L86 38 L94 52 Q95 40 90 30Z M80 84 L72 82 L64 94 Q74 91 80 84Z M36 94 L28 82 L20 84 Q27 91 36 94Z M6 52 L14 38 L10 30 Q5 40 6 52Z" fill="#1D1D1F"/>' },
    };
  var K = '#1D1D1F', L = 'stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var ART = {
    tennis: BALLS.tennis.svg, basket: BALLS.basketball.svg, volley: BALLS.volleyball.svg, soccer: BALLS.soccer.svg,
    bone: '<g transform="rotate(-35 50 50)"><path d="M24 40 a11 11 0 1 1 10 -8 l0 6 h32 l0 -6 a11 11 0 1 1 10 8 v20 a11 11 0 1 1 -10 8 l0 -6 h-32 l0 6 a11 11 0 1 1 -10 -8 a11 11 0 0 1 0 -20Z" fill="#FFF6DF" ' + L + '/></g>',
    bulb: '<path d="M50 8 a30 30 0 0 1 17 54 c-3 3 -4 6 -4 10 h-26 c0 -4 -1 -7 -4 -10 a30 30 0 0 1 17 -54Z" fill="#FFD84D" ' + L + '/><path d="M38 78 h24 M40 86 h20 M45 93 h10 M41 44 l6 8 l6 -8 l6 8" fill="none" ' + L + '/>',
    brain: '<path d="M50 20 c-8 -10 -24 -6 -25 5 c-12 1 -16 14 -9 21 c-8 8 -3 22 8 23 c2 13 18 15 26 6 c8 9 24 7 26 -6 c11 -1 16 -15 8 -23 c7 -7 3 -20 -9 -21 c-1 -11 -17 -15 -25 -5Z" fill="#F5B5C4" ' + L + '/><path d="M50 20 v55 M36 33 c6 0 8 4 7 9 M25 48 c5 -3 11 -1 12 5 M36 66 c0 -5 3 -7 7 -7 M64 33 c-6 0 -8 4 -7 9 M75 48 c-5 -3 -11 -1 -12 5 M64 66 c0 -5 -3 -7 -7 -7" fill="none" ' + L + '/>',
    pencil: '<g transform="rotate(40 50 50)"><path d="M40 18 h20 v56 l-10 18 l-10 -18Z" fill="#F2C230" ' + L + '/><path d="M40 74 h20 l-10 18Z" fill="#FFF0D0" ' + L + '/><path d="M46.500 86 h7 l-3.500 6Z" fill="' + K + '"/><path d="M40 18 v-6 a4 4 0 0 1 4 -4 h12 a4 4 0 0 1 4 4 v6Z" fill="#F5B5C4" ' + L + '/><path d="M50 20 v52" ' + L + '/></g>',
    paper: '<g transform="rotate(-6 50 50)"><path d="M22 8 h42 l14 14 v70 h-56Z" fill="#fff" ' + L + '/><path d="M64 8 v14 h14" fill="#E8E8EC" ' + L + '/><path d="M32 58 h36 M32 68 h36 M32 78 h22" stroke="#B9B9C0" stroke-width="3" stroke-linecap="round"/><path d="M33 46 l8 -22 l8 22 M36 39 h10 M54 35 h12 M60 29 v12" fill="none" stroke="#C9412E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>',
    paw: '<circle cx="50" cy="50" r="44" fill="#2F5BD3"/><path d="M50 48 c12 0 22 12 18 22 c-3 8 -12 4 -18 4 c-6 0 -15 4 -18 -4 c-4 -10 6 -22 18 -22Z" fill="#fff"/><ellipse cx="27" cy="46" rx="6.500" ry="9" fill="#fff"/><ellipse cx="41" cy="31" rx="7" ry="10" fill="#fff"/><ellipse cx="59" cy="31" rx="7" ry="10" fill="#fff"/><ellipse cx="73" cy="46" rx="6.500" ry="9" fill="#fff"/>',
    clock: '<rect x="4" y="26" width="92" height="50" rx="12" fill="' + K + '"/><path d="M26 76 l-5 8 M74 76 l5 8" ' + L + '/>'
  };
  // Words drawn on top in the page font
  var WORDS = { clock: ['11:58', 32, '#FF6B57', 51, 0] };
  function star(n, r1, r2) { var p = ''; for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n, r = i % 2 ? r2 : r1; p += (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r).toFixed(1); } return p + 'Z'; }
  ART.woof = '<path d="' + star(14, 47, 38) + '" fill="#C9412E"/>'; WORDS.woof = ['woof!', 25, '#fff', 50, -12];
  ART.first = '<path d="M16 18 h68 a12 12 0 0 1 12 12 v30 a12 12 0 0 1 -12 12 h-42 l-16 16 v-16 h-10 a12 12 0 0 1 -12 -12 v-30 a12 12 0 0 1 12 -12Z" fill="#fff" ' + L + '/>'; WORDS.first = ['you first', 20, K, 45, 0];
  function dogArt(mood, look, extra) {
    var s = TF.dogSVG(mood, '', look).replace(/<ellipse class="shadow"[^>]*>/, '').replace(/^[\s\S]*?<g class="tail">/, '<g class="tail">').replace(/<\/svg>\s*$/, '');
    return '<style>.eyes-sleep,.carry>g{display:none}' + (extra || '') + '</style>' + s;
  }
  var BALL = '.carry>.ball{display:inline}', MOPE = '.head{transform-box:fill-box;transform-origin:10% 75%;transform:rotate(14deg)}.tail{transform-box:fill-box;transform-origin:100% 100%;transform:rotate(-85deg)}';
  var DOGS = {
    dBall: ['proud', {}, BALL], dGlasses: ['neutral', { fur: 'cream', accessory: 'glasses' }], dCrown: ['proud', { fur: 'black', accessory: 'crown' }], dMope: ['mope', {}, MOPE],
    dParty: ['proud', { fur: 'ginger', accessory: 'party' }], dHead: ['neutral', { fur: 'chocolate', accessory: 'headphones' }], dScarf: ['proud', { fur: 'grey', accessory: 'scarf' }],
    dBow: ['proud', { fur: 'golden', accessory: 'bowtie' }], dFlower: ['proud', { fur: 'cream', accessory: 'flower' }], dBand: ['neutral', { fur: 'ginger', accessory: 'bandana' }],
    dGlas2: ['proud', { fur: 'black', accessory: 'glasses' }], dCrown2: ['neutral', { fur: 'golden', accessory: 'crown' }]
  };
  function raster(inner, vb, W, edge, word) {
    return new Promise(function (ok) {
      var H = Math.round(W * vb[3] / vb[2]), im = new Image();
      im.onload = function () {
        var a = document.createElement('canvas'), c = a.getContext('2d'), b = document.createElement('canvas'), d = b.getContext('2d'), w = document.createElement('canvas'), e = w.getContext('2d');
        a.width = b.width = w.width = W + edge * 2; a.height = b.height = w.height = H + edge * 2;
        c.drawImage(im, edge, edge, W, H);
        e.drawImage(a, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#fff'; e.fillRect(0, 0, w.width, w.height);
        for (var i = 0; i < 32; i++) d.drawImage(w, Math.cos(i * Math.PI / 16) * edge * .9, Math.sin(i * Math.PI / 16) * edge * .9);
        d.drawImage(a, 0, 0);
        if (word) { d.translate(b.width / 2, edge + H * word[3] / 100); d.rotate(word[4] * Math.PI / 180); d.font = W * word[1] / 100 + 'px "Bagel Fat One"'; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillStyle = word[2]; d.fillText(word[0], 0, 0); }
        ok(b);
      };
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb.join(' ') + '" width="' + W + '" height="' + H + '">' + inner + '</svg>');
    });
  }
  var made = {};
  function sticker(name) {
    if (made[name]) return made[name];
    var dg = DOGS[name];
    var p = dg ? raster(dogArt(dg[0], dg[1], dg[2]), [6, -6, 130, 104], 420, 12) : raster(ART[name], [0, 0, 100, 100], 260, 9, WORDS[name]);
    return made[name] = p.then(function (c) { return new Promise(function (ok) { c.toBlob(function (b) { ok(URL.createObjectURL(b)); }); }); });
  }
  function stick(name, img) { sticker(name).then(function (u) { img.src = u; }); return img; }
  var fontReady = document.fonts ? Promise.race([document.fonts.load('40px "Bagel Fat One"'), new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve();

  /* ---------- Header ---------- */
  var hd = $('.hd'), meter = $('.meter'), menu = $('.menu'), lastY = 0;
  menu.onclick = function () { menu.setAttribute('aria-expanded', hd.classList.toggle('open')); };
  $('.nav').addEventListener('click', function () { hd.classList.remove('open'); menu.setAttribute('aria-expanded', false); });
  function header() {
    var y = scrollY, p = Math.max(.03, clamp(y / (root.scrollHeight - innerHeight || 1)));
    if (p > .985) p = 1;
    hd.classList.toggle('solid', y > innerHeight * (motion ? 4 : 1) - 40); hd.classList.toggle('away', y > lastY && y > innerHeight * (motion ? 4 : 1)); lastY = y;
    $('i', meter).style.transform = 'scaleX(' + p + ')'; $('b', meter).textContent = 'brain ' + Math.round(p * 100) + '%';
    meter.classList.toggle('mid', p > .3 && p <= .75); meter.classList.toggle('full', p > .75);
    $('.hello').style.visibility = y > 60 ? 'hidden' : ''; hd.classList.toggle('top', y <= 60);
  }
  addEventListener('scroll', header, { passive: true }); header();

  /* ---------- Hero + unpack. [sticker, x, y, width, turn, depth]; x, y = % of screen from the middle ---------- */
  var HERO = {
    pc: [['dBall', -37, -27, 19, -8, 1.5], ['dGlasses', 37, 28, 20, 6, 1.6], ['dCrown', 38, -23, 14, 8, 1.3], ['first', -22, -35, 9, -8, 2], ['volley', 25, -33, 6.5, 0, 2.4], ['brain', -44, 2, 8, -10, 2.2],
      ['paper', 21, 37, 8.500, 10, 1.8], ['basket', -12, 41, 7, 0, 2.3], ['bulb', 45, 3, 7, 12, 2.2], ['clock', 6, -39, 9.500, -5, 1.9], ['bone', 5, 42, 7.500, 8, 2], ['woof', -8, -41, 8, 6, 2.4], ['pencil', 47, -40, 7, 0, 1.7], ['paw', -47, 41, 6.500, -12, 2.5], ['soccer', -25, 42, 6.500, 0, 2.1]],
    mo: [['dBall', -27, -32, 44, -8, 1.5], ['dCrown', 30, -27, 34, 8, 1.3], ['dGlasses', 27, 39, 44, 6, 1.6], ['first', 4, -36, 19, -6, 2], ['brain', 40, 26, 17, -10, 2.2], ['clock', -37, -18, 19, -8, 1.9], ['volley', 2, -21, 12, 0, 2.4], ['woof', 4, 27, 18, 8, 2.3], ['basket', 6, 45, 15, 0, 2.2], ['bulb', 44, -39, 14, 12, 2]]
  };
  // Where the window sits in the hero, and where each part ends up: [x, y, turn, scale]
  var SPOT = {
    pc: { hero: [-34, 24, -9, .56], win: [3, -13, -6, .82], lab: [-6, -34.5, -6, 1], hold: [31, -25, 4, .74], 'try': [35, 8, -5, 1], cmp: [16, 28, 3, 1], dog: [38, 33, 0, 1.05] },
    mo: { hero: [-26, 37, -9, .58], win: [-14, -30, -5, .7], lab: [-22, -39.500, -5, 1.2], hold: [15, -19, 4, .7], 'try': [-22, -7, -4, .9], cmp: [7, 4.500, 2, 1], dog: [31, -7, 0, 1.1] }
  };
  var AT = { win: [0, 0], hold: [0, 4.300], 'try': [3, 2], cmp: [0, 3], dog: [9, -16.200], lab: [-6, -9] };
  var stage = $('.stage'), box = $('.pieces'), pieces = [], small = isSmall(), parts = {};
  $$('.part').forEach(function (el) { parts[el.dataset.p] = el; });
  function build() {
    box.textContent = '';
    pieces = HERO[small ? 'mo' : 'pc'].map(function (p) {
      var el = document.createElement('div'), im = new Image(); el.className = 'pc'; el.style.width = p[3] + 'vw'; im.alt = ''; stick(p[0], im); el.appendChild(im); box.appendChild(el);
      if (!motion) el.style.transform = 'translate(-50%,-50%) translate(' + p[1] + 'vw,' + p[2] + 'svh) rotate(' + p[4] + 'deg)';
      return { el: el, x: p[1], y: p[2], r: p[4], d: p[5] };
    });
  }
  var hexes = [[207, 221, 60], [29, 29, 31]], cur = 0, burst = 0, t0 = 0, mx = 0, my = 0, tx = 0, ty = 0, copy = $('.hero-copy'), how = $('.how-copy'), show = $('.show');
  function scene(now) {
    var W = innerWidth, H = stage.clientHeight, total = show.offsetHeight - H, P = clamp((scrollY - show.offsetTop) / total);
    if (scrollY > show.offsetTop + show.offsetHeight) { cur = 1; return; }
    cur += (P - cur) * .16; if (Math.abs(P - cur) < .0004) cur = P;
    burst = t0 ? outExpo(clamp((now - t0) / 1300)) : 0;
    mx += (tx - mx) * .07; my += (ty - my) * .07;
    var o = clamp(cur / .28), e = o * o, bg = clamp((cur - .13) / .13), k = inOut(clamp((cur - .05) / .25)), u = parseFloat(getComputedStyle(parts.dog).width) / 13;
    stage.style.backgroundColor = 'rgb(' + hexes[0].map(function (c, i) { return Math.round(lerp(c, hexes[1][i], bg)); }) + ')';
    hd.classList.toggle('dark', bg > .5); hd.style.color = bg > .5 ? '#fff' : '';
    pieces.forEach(function (p, i) {
      var f = 1 + e * (1.4 + p.d * 1.500), m = p.d * (1 - o) * 11, dir = i % 2 ? 1 : -1;
      p.el.style.transform = 'translate(-50%,-50%) translate3d(' + (W * p.x / 100 * burst * f - mx * m) + 'px,' + (H * p.y / 100 * burst * f + e * H * .25 * (p.y > 0 ? 1 : -1) - my * m) + 'px,0) rotate(' + (p.r * burst + (1 - burst) * 90 * dir + e * 50 * dir * p.d) + 'deg) scale(' + lerp(.2, 1, burst) * (1 + e * p.d * .9) + ')';
      p.el.style.visibility = o >= 1 ? 'hidden' : '';
    });
    var cin = clamp((now - t0 - 150) / 550), back = 1 + 2.200 * Math.pow(cin - 1, 3) + 1.200 * Math.pow(cin - 1, 2), co = clamp((cur - .03) / .09);
    copy.style.opacity = (t0 ? cin : 0) * (1 - co); copy.style.transform = 'scale(' + (lerp(.82, 1, back) + co * .25) + ')'; copy.style.visibility = co >= 1 ? 'hidden' : '';
    // The window: from its corner to the middle, then apart
    var S = SPOT[small ? 'mo' : 'pc'], h = S.hero, gx = lerp(W * h[0] / 100 * burst, 0, k), gy = lerp(H * h[1] / 100 * burst, small ? -H * .1 : 0, k), gr = lerp(h[2], 0, k), gs = lerp(h[3] * lerp(.3, 1, burst), small ? 1.150 : 1.250, k), a = gr * Math.PI / 180;
    ['win', 'hold', 'try', 'cmp', 'dog', 'lab'].forEach(function (n, i) {
      var q = inOut(clamp((cur - .34 - [0, .03, .09, .15, .06, 0][i]) / .2)), s = S[n], ox = AT[n][0] * u * gs, oy = AT[n][1] * u * gs;
      var x = lerp(gx + ox * Math.cos(a) - oy * Math.sin(a), W * s[0] / 100, q), y = lerp(gy + ox * Math.sin(a) + oy * Math.cos(a), H * s[1] / 100, q), hide = n === 'try' || n === 'cmp' || n === 'lab';
      var el = parts[n]; el.style.transform = 'translate(-50%,-50%) translate3d(' + x + 'px,' + y + 'px,0) rotate(' + lerp(gr, s[2], q) + 'deg) scale(' + lerp(hide ? gs * .5 : gs, s[3], q) + ')';
      el.style.opacity = hide ? clamp(q * 5) : 1; el.style.zIndex = n === 'dog' ? 8 : q > .5 && n !== 'win' ? 7 : { win: 5, hold: 6 }[n] || 4;
      var lab = $('.lab', el); if (lab) lab.style.transform = 'scale(' + inOut(clamp((cur - .54 - i * .02) / .07)) + ')';
    });
    var hc = clamp((cur - .5) / .12); how.style.visibility = hc > 0 ? 'visible' : 'hidden'; how.style.opacity = hc; how.style.transform = 'translateY(' + (1 - hc) * 40 + 'px)';
  }

  /* ---------- Tape, class photo ---------- */
  $$('.tape span').forEach(function (s) { s.textContent = new Array(9).join(s.dataset.t); });
  var tape = $('.tape'), tapes = $$('.tape span'), photo = $('.photo'), klass = $('.class'), kids = ['dBow', 'dGlasses', 'dParty', 'dGlas2', 'dHead', 'dCrown2', 'dScarf', 'dBand', 'dCrown', 'dFlower', 'dMope', 'dBall'].map(function (n) { var im = new Image(); im.alt = ''; stick(n, im); photo.appendChild(im); return im; });
  function drift() {
    var r = tape.getBoundingClientRect();
    if (r.top > -200 && r.top < innerHeight + 200) { var q = r.top / innerHeight; tapes[0].style.transform = 'translateX(' + (-25 + q * 22) + '%)'; tapes[1].style.transform = 'translateX(' + (-3 - q * 22) + '%)'; }
    var c = klass.getBoundingClientRect();
    if (c.top < innerHeight && c.bottom > 0) {
      var g = photo.getBoundingClientRect(), t = clamp((innerHeight * .95 - g.top) / (innerHeight * .65)); t = 1 - (1 - t) * (1 - t);
      kids.forEach(function (im, i) { var a = i * 2.400, d = innerWidth * (.2 + (i % 4) * .07) * (1 - t); im.style.transform = 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) rotate(' + (i % 2 ? 1 : -1) * (35 + i * 5) * (1 - t) + 'deg)'; });
    }
  }

  /* ---------- Fetch ---------- */
  var toysOn = false, sec = $('.fetch'), run = $('#runner'), said = $('#fetched'), T = [], grab = null, seen = false, got = 0, dog = { x: 0, dir: 1, job: null, carry: null, t: 0 }, SW, SH;
  var TOYS = ['tennis', 'basket', 'soccer', 'volley', 'bone', 'brain', 'paper', 'woof', 'bulb'];
  function sizeToys() {
    SW = sec.clientWidth; SH = sec.clientHeight; var base = Math.max(74, Math.min(150, SW * .095));
    T.forEach(function (t, i) { t.w = base * [.8, 1.150, 1, 1.050, 1.050, 1.100, 1.150, 1.100, .95][i]; t.rad = t.w * .45; t.el.style.width = t.w + 'px'; t.x = Math.min(Math.max(t.x, t.rad), SW - t.rad); });
  }
  function hurl(t) { t.vx = (Math.random() - .5) * SW * 1.300; t.vy = -Math.sqrt(2 * 2300 * SH * (.45 + Math.random() * .3)); t.va = (Math.random() - .5) * 700; t.rest = 0; }
  function every() { T.forEach(function (t, i) { if (t === dog.carry) return; t.x = SW * (i + .7) / (T.length + .4); t.y = -t.rad - Math.random() * SH * .6; t.vx = (Math.random() - .5) * 300; t.vy = 0; t.va = (Math.random() - .5) * 400; t.rest = 0; }); }
  function fetchIt(t) { if (dog.carry) return; dog.job = t; }
  function physics(dt) {
    T.forEach(function (t) {
      if (t === dog.carry) return;
      if (grab && grab.t === t) { t.vx = lerp(t.vx, (grab.x - t.x) / dt * .5, .4); t.vy = lerp(t.vy, (grab.y - t.y) / dt * .5, .4); t.x += (grab.x - t.x) * .5; t.y += (grab.y - t.y) * .5; return; }
      t.vy += 2300 * dt; t.x += t.vx * dt; t.y += t.vy * dt; t.a += t.va * dt;
      if (t.x < t.rad) { t.x = t.rad; t.vx = Math.abs(t.vx) * .6; } if (t.x > SW - t.rad) { t.x = SW - t.rad; t.vx = -Math.abs(t.vx) * .6; }
      var fl = SH - t.rad - 6;
      if (t.y > fl) { t.y = fl; t.vy = t.vy > 130 ? -t.vy * .55 : 0; t.vx *= Math.exp(-2.200 * dt); t.va = t.vx / t.rad * 57; if (Math.abs(t.vx) < 6) t.vx = t.va = 0; }
    });
    for (var i = 0; i < T.length; i++) for (var j = i + 1; j < T.length; j++) {
      var p = T[i], q = T[j]; if (p === dog.carry || q === dog.carry) continue;
      var dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, o = p.rad + q.rad - d; if (o <= 0) continue;
      dx /= d; dy /= d; p.x -= dx * o / 2; p.y -= dy * o / 2; q.x += dx * o / 2; q.y += dy * o / 2;
      var rv = (q.vx - p.vx) * dx + (q.vy - p.vy) * dy; if (rv < 0) { var im = -rv * .75; p.vx -= dx * im; p.vy -= dy * im; q.vx += dx * im; q.vy += dy * im; }
    }
    // Noodle: runs to what you threw, brings it to the middle, tosses it back
    var dw = run.offsetWidth, goal = null, busy = false;
    if (dog.carry) goal = SW / 2; else if (dog.job && !(grab && grab.t === dog.job)) goal = dog.job.x;
    if (goal !== null) {
      var stand = goal;
      if (!dog.carry) { // beside the toy, so his mouth reaches it
        if (dog.job !== dog.of) { dog.of = dog.job; dog.t = 0; dog.side = dog.x < goal ? -1 : 1; }
        stand = goal + dog.side * dw * .36; if (stand < dw * .1 || stand > SW - dw * .1) { dog.side = -dog.side; stand = goal + dog.side * dw * .36; }
      }
      var gap = stand - dog.x;
      if (Math.abs(gap) > 9) { busy = true; dog.dir = gap > 0 ? 1 : -1; dog.x += dog.dir * Math.min(Math.abs(gap), (dog.carry ? 420 : 760) * dt); }
      else if (dog.carry) { var c = dog.carry; dog.carry = dog.job = dog.of = null; hurl(c); got++; said.textContent = 'Noodle has fetched ' + got + (got === 1 ? ' thing.' : ' things.'); run.classList.add('happy'); setTimeout(function () { run.classList.remove('happy'); }, 1200); }
      else { dog.dir = -dog.side; dog.t += dt; if (dog.job.y > SH - dw * .62 || dog.t > .8) { dog.carry = dog.job; dog.carry.a = 0; } } // on top of a pile: he jumps for it
    }
    run.classList.toggle('run', busy);
    if (dog.carry) { dog.carry.x = dog.x + dog.dir * dw * .4; dog.carry.y = SH - dw * .36; dog.carry.vx = dog.carry.vy = 0; }
    dog.x = Math.max(dw * .1, Math.min(SW - dw * .1, dog.x));
    run.style.transform = 'translateX(' + (dog.x - dw / 2) + 'px) scaleX(' + dog.dir + ')';
    T.forEach(function (t) { t.el.style.transform = 'translate3d(' + (t.x - t.w / 2) + 'px,' + (t.y - t.w / 2) + 'px,0) rotate(' + t.a + 'deg)'; t.el.style.zIndex = t === dog.carry || grab && grab.t === t ? 4 : 2; });
  }
  T = TOYS.map(function (n, i) {
    var el = new Image(); el.className = 'toy'; el.alt = ''; el.draggable = false; stick(n, el); sec.appendChild(el);
    var t = { el: el, x: i * 100, y: -300, vx: 0, vy: 0, a: 0, va: 0 };
    var pos = function (e) { var r = sec.getBoundingClientRect(); return { t: t, x: e.clientX - r.left, y: e.clientY - r.top }; };
    el.addEventListener('pointerdown', function (e) { e.preventDefault(); if (dog.carry === t) dog.carry = null; grab = pos(e); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', function (e) { if (grab && grab.t === t) grab = pos(e); });
    ['pointerup', 'pointercancel'].forEach(function (k) { el.addEventListener(k, function () { if (grab && grab.t === t) { grab = null; fetchIt(t); } }); });
    return t;
  });
  sizeToys(); dog.x = SW * .5;
  if (motion) {
    $('#toss').onclick = function () { var t = T.filter(function (x) { return x !== dog.carry; })[Math.floor(Math.random() * (T.length - 1))]; hurl(t); setTimeout(fetchIt, 350, t); };
    $('#again').onclick = every;
    new IntersectionObserver(function (en) { en.forEach(function (e) { toysOn = e.isIntersecting; if (e.intersectionRatio > .4 && !seen) { seen = true; sizeToys(); every(); } }); }, { threshold: [0, .45] }).observe(sec);
  } else {
    $('.fetch .acts').hidden = true; $('.fetch-copy p').textContent = 'Balls, bones, your essay. He fetches all of it.';
    T.forEach(function (t, i) { t.x = SW * (i + .7) / (T.length + .4); t.el.style.transform = 'translate(' + (t.x - t.w / 2) + 'px,' + (SH - t.w - 4) + 'px)'; }); run.style.transform = 'translateX(' + (SW / 2 - run.offsetWidth / 2) + 'px)'; run.style.bottom = '150px';
  }

  /* ---------- Dress up ---------- */
  var ACC = [['none', 'Nothing'], ['party', 'Party hat'], ['glasses', 'Glasses'], ['crown', 'Crown'], ['scarf', 'Scarf'], ['bowtie', 'Bow tie'], ['headphones', 'Headphones'], ['flower', 'Flower'], ['bandana', 'Bandana']];
  var look = { accessory: 'crown', fur: 'golden' }, big = $('#bigDog'), msg = $('.msg');
  function dress(hop) {
    draw(big, 'proud', look);
    $$('.tray button').forEach(function (b, i) { b.setAttribute('aria-pressed', ACC[i][0] === look.accessory); }); $$('.furs button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === look.fur); });
    if (hop && motion) { big.classList.remove('hop', 'trick'); void big.offsetWidth; big.classList.add(hop === 2 ? 'trick' : 'hop'); }
  }
  ACC.forEach(function (a) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', a[1]); b.title = a[1];
    b.innerHTML = TF.dogSVG('neutral', '', { accessory: a[0] }).replace('0 0 140 100', '72 -3 60 72').replace('overflow="visible"', 'style="overflow:hidden"').replace('role="img" aria-label=""', 'aria-hidden="true"');
    b.onclick = function () { look.accessory = a[0]; msg.textContent = ''; dress(1); }; $('.tray').appendChild(b);
  });
  Object.keys(TF.FURS).forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.dataset.f = k; b.style.setProperty('--c', TF.FURS[k].fur); b.setAttribute('aria-label', TF.FURS[k].name + ' fur'); b.title = TF.FURS[k].name; b.onclick = function () { look.fur = k; dress(1); }; $('.furs').appendChild(b); });
  big.onclick = function () { dress(2); };
  $('#rand').onclick = function () { var f = Object.keys(TF.FURS); look = { accessory: ACC[1 + Math.floor(Math.random() * 8)][0], fur: f[Math.floor(Math.random() * f.length)] }; dress(2); };
  $('#save').onclick = function () {
    raster(dogArt('proud', look), [6, -6, 130, 104], 900, 22).then(function (d) {
      var cv = document.createElement('canvas'), c = cv.getContext('2d'); cv.width = 1080; cv.height = 1920;
      c.fillStyle = '#F1BC62'; c.fillRect(0, 0, 1080, 1920); c.drawImage(d, 540 - d.width / 2, 840 - d.height / 2);
      c.fillStyle = '#1D1D1F'; c.textAlign = 'center'; c.font = '112px "Bagel Fat One"'; c.fillText('he won’t give me', 540, 270); c.fillText('the answer', 540, 390);
      c.font = '64px "Bagel Fat One"'; c.fillText('trythinkfirst.com', 540, 1470);
      cv.toBlob(function (bl) {
        var f = new File([bl], 'my-noodle.png', { type: 'image/png' });
        function dl() { var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); msg.textContent = 'Saved. He looks great.'; }
        if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function (e) { if (e.name !== 'AbortError') dl(); }); else dl();
      });
    });
  };
  dress();

  /* ---------- Chat + try it yourself ---------- */
  stick('dMope', $('#chatDog'));
  new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { ob.disconnect(); $$('.chat li').forEach(function (li, i) { setTimeout(function () { li.classList.add('in'); }, i * 420); }); } }, { threshold: .2 }).observe($('.chat'));
  var POINTS = [
    ['The green (chlorophyll) fades', /green|chlorophyll|fade|break/i], ['Shorter days set it off', /\bdays?\b|light|sun|shorter|dark/i],
    ['Yellow and orange were hiding underneath', /yellow|orange|hidden|hiding|underneath|already|carotenoid/i], ['Some trees make new red pigment', /\bred\b|purple|anthocyanin/i]
  ];
  function compare() {
    var text = $('#try').value.trim(), ideas = text.split(/\n+|[.!?]+\s+/).map(function (x) { return x.trim(); }).filter(Boolean), k = 0, a = [], b = [];
    POINTS.forEach(function (p) { (p[1].test(text) ? a : b).push(p[0]); });
    [a, b, ideas.filter(function (i) { return !POINTS.some(function (p) { return p[1].test(i); }); })].forEach(function (l, c) {
      var ul = $$('.piles ul')[c]; ul.textContent = ''; (l.length ? l : [['Nothing yet. Have a guess.', 'Nothing. Good dog. Good you.', 'Nothing extra this time.'][c]]).forEach(function (t) { var li = document.createElement('li'); li.style.setProperty('--k', k++); li.textContent = t; ul.appendChild(li); });
    });
  }
  $('#go').onclick = compare; compare();
  $('#try').addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) compare(); });

  /* ---------- What's new. Newest first; add an entry with each release. ---------- */
  var CHANGES = [
    ['0.7.7', '2026-11-29', ['If Think First restarts while you\u2019re setting up (for example after turning on Screen Recording), the welcome guide now comes back where you left off, shows whether the permission worked, and walks you through the rest.']],
    ['0.7.6', '2026-11-29', ['When Noodle reads your question off the screen, he no longer mixes up a lowercase l and a capital I, so a question like \u201cexplain it like I\u2019m 12\u201d is saved correctly.']],
    ['0.7.5', '2026-11-24', ['The welcome guide has a new \u201cNot working?\u201d button. It walks you through the usual fixes when Think First isn\u2019t in the Settings list or still says \u201cNot yet\u201d, and lets you email us with the details filled in.', 'After you turn on Screen Recording, a Restart button appears. macOS only applies it after Think First restarts.', 'If Think First is running from Downloads or the disk image, the guide offers to move it to Applications, where macOS keeps its permissions.']],
    ['0.7.4', '2026-11-24', ['If Noodle can\u2019t see your screen yet, he tells you, and the welcome guide comes back on the permissions step when you open an AI app.', 'The welcome guide now opens on top, even when an AI app is in full screen, instead of hiding behind it.', 'The butterfly Noodle chases flaps more gently instead of flickering.', 'New contact email: hello@trythinkfirst.com.']],
    ['0.7.2', '2026-11-18', ['Korean works now. If you write your attempt in Korean, Noodle compares it properly with the answer and sorts the question into the right subject.', 'When Noodle has to read the chat off the screen, he now uses Apple\u2019s own text recognition. It\u2019s more accurate, and it reads Korean.', 'Opening Think First while it is already running no longer starts a second Noodle.']],
    ['0.7.1', '2026-11-16', ['Noodle fetches answers much faster. He keeps an eye on the AI while you write, so if the answer is already finished he brings it back in about 3 seconds instead of up to 15.', 'A blinking text cursor in the AI app no longer makes him think the answer is still being written.']],
    ['0.7.0', '2026-11-16', ['New setting: <b>Between questions</b>. Noodle can play around, sit still, or hide until you ask an AI something. Find it in Settings, or in the Noodle menu in the menu bar.']],
    ['0.6.9', '2026-11-14', ['The welcome guide waits on the permissions step until both are on, and comes back each time Think First opens until they are.']],
    ['0.6.8', '2026-11-14', ['Think First is now signed and checked by Apple, so it opens without the “unidentified developer” warning.', 'Because the signature changed, macOS asks once more for the two permissions.']],
    ['0.6.7', '2026-11-14', ['A What’s new page in the app. It opens once after each update.', 'Settings shows which version you have.']],
    ['0.6.6', '2026-11-02', ['Updated the contact email on the legal pages.']],
    ['0.6.5', '2026-11-02', ['Privacy, Terms of Service and Copyright pages, under Settings → Legal.']],
    ['0.6.4', '2026-11-01', ['Noodle reads the AI’s answer as text from its window, so bookmarks and cut-off words stay out of your comparison.', 'Long answers that run off the screen can be read in full.']],
    ['0.6.3', '2026-11-01', ['Noodle reads your exact question from the chat box.', 'Short replies like “ok thanks” no longer bring up the “your turn first” screen.', 'Edit or remove any question in History.']],
    ['0.6.2', '2026-11-01', ['A softer dark mode, and an Appearance setting: Automatic, Light or Dark.', 'Noodle stays on the ground when you swipe between desktops.']],
    ['0.6.1', '2026-11-01', ['On a new install, the welcome guide opens first.']],
    ['0.6.0', '2026-11-01', ['Think First updates itself. New versions download in the background and install when you restart.']],
    ['0.5.0', '2026-11-01', ['Think First becomes a full app: Today, the AI Dependency Index, History, Review cards, Subjects and Settings.', 'Dress Noodle up: name, fur, collar and outfits you unlock with tricks and streaks.', 'Noodle learns to play ball, bury bones, chase butterflies and howl at night.']]
  ];
  function log(all) {
    $('#log').innerHTML = CHANGES.slice(0, all ? 99 : 2).map(function (c) { return '<article class="ver"><header><h3>Version ' + c[0] + '</h3><time datetime="' + c[1] + '">' + new Date(c[1] + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '</time></header><ul>' + c[2].map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></article>'; }).join('');
    $('#moreLog').hidden = all;
  }
  $('#moreLog').onclick = function () { log(true); }; log(false);

  /* ---------- Downloads so far (GitHub .dmg + App Store) ---------- */
  if (/iPhone|iPad|Android/i.test(navigator.userAgent)) { $('#phone').hidden = false; $('.hero-copy .fine').hidden = true; }
  fetch('https://api.github.com/repos/ThinkFirstNoodle/think-first/releases?per_page=100').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (rel) {
    var total = 40 + 20; // 40 before releases moved here, 20 from the Mac App Store (update by hand)
    rel.forEach(function (x) { x.assets.forEach(function (a) { if (/\.dmg$/.test(a.name) && !/Schools/.test(a.name)) total += a.download_count; }); });
    $('#count').textContent = total.toLocaleString(); $('#countBox').hidden = false;
  }).catch(function () {});

  fontReady.then(function () {
    build();
    if (!motion) return;
    Promise.race([Promise.all(HERO[small ? 'mo' : 'pc'].map(function (p) { return sticker(p[0]); })), new Promise(function (r) { setTimeout(r, 1500); })]).then(function () { root.classList.add('ready'); t0 = performance.now(); });
  });
  if (!motion) return;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  var w0 = innerWidth; addEventListener('resize', function () { if (innerWidth === w0) return; w0 = innerWidth; if (small !== isSmall()) { small = isSmall(); build(); } sizeToys(); });
  var last = performance.now();
  (function tick(now) { var dt = Math.min(.033, Math.max(.001, (now - last) / 1000)); last = now; scene(now); drift(); if (toysOn && seen) physics(dt); requestAnimationFrame(tick); })(last);
})();
