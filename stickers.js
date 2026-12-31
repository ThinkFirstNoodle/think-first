// Noodle's furs and the die-cut stickers, shared by the homepage, schools and families pages.
(function () {
  'use strict';
  var TF = window.TF;
  TF.FURS = {
    golden: { name: 'Golden', fur: '#E2B574', ear: '#8E5B2C', belly: '#F4DDB5' }, chocolate: { name: 'Chocolate', fur: '#9A6644', ear: '#55331F', belly: '#D9B48F' },
    cream: { name: 'Cream', fur: '#F2E3C4', ear: '#C7A06B', belly: '#FBF3E2' }, grey: { name: 'Grey', fur: '#BDB8B1', ear: '#6E6862', belly: '#E4E0DA' },
    black: { name: 'Black', fur: '#4A4440', ear: '#2A2522', belly: '#857B72' }, ginger: { name: 'Ginger', fur: '#E39A55', ear: '#A5571F', belly: '#F6D2A8' }
  };
  var css = document.createElement('style'); css.textContent = TF.DOG_CSS + '.dog{display:block}'; document.head.appendChild(css);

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
  // more stickers for the schools and families pages
  ART.apple = '<path d="M50 30 c-10 -9 -34 -6 -34 20 c0 22 15 40 26 40 c4 0 5 -2 8 -2 c3 0 4 2 8 2 c11 0 26 -18 26 -40 c0 -26 -24 -29 -34 -20Z" fill="#C9412E" ' + L + '/><path d="M50 30 c0 -10 3 -16 9 -21" fill="none" ' + L + '/><path d="M55 20 c4 -10 14 -12 22 -10 c-2 9 -12 14 -22 10Z" fill="#7DB04A" ' + L + '/>';
  ART.ruler = '<g transform="rotate(-38 50 50)"><rect x="4" y="36" width="92" height="28" rx="4" fill="#F1BC62" ' + L + '/><path d="M16 36 v12 M28 36 v8 M40 36 v12 M52 36 v8 M64 36 v12 M76 36 v8 M88 36 v12" ' + L + '/></g>';
  ART.bell = '<path d="M50 12 c18 0 26 14 26 30 c0 16 4 22 10 28 h-72 c6 -6 10 -12 10 -28 c0 -16 8 -30 26 -30Z" fill="#F2C230" ' + L + '/><path d="M42 72 a8 9 0 0 0 16 0Z" fill="' + K + '"/><circle cx="50" cy="10" r="5" fill="#F2C230" ' + L + '/>';
  ART.code = '<rect x="3" y="22" width="94" height="56" rx="14" fill="#fff" ' + L + '/><path d="M16 66 h68" stroke="#CFDD3C" stroke-width="5" stroke-linecap="round"/>'; WORDS.code = ['NOODLE', 20, K, 47, 0];
  ART.cone = '<path d="M42 10 h16 l20 68 h-56Z" fill="#E8833A" ' + L + '/><path d="M36.500 30 h27 l5 17 h-37Z M26 62 h48 l5 16 h-58Z" fill="#fff" ' + L + '/><rect x="10" y="78" width="80" height="12" rx="5" fill="#E8833A" ' + L + '/>';
  ART.heart = '<path d="M50 88 C10 58 6 38 14 24 c9 -15 29 -12 36 4 c7 -16 27 -19 36 -4 c8 14 4 34 -36 64Z" fill="#C9412E" ' + L + '/>';
  ART.phone = '<rect x="26" y="4" width="48" height="92" rx="11" fill="' + K + '"/><rect x="31" y="10" width="38" height="80" rx="6" fill="#CFDD3C"/><rect x="42" y="13" width="16" height="4" rx="2" fill="' + K + '"/><path d="M38 52 l9 9 l16 -18" fill="none" stroke="' + K + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  ART.house = '<path d="M50 12 L92 48 H82 V88 H18 V48 H8Z" fill="#fff" ' + L + '/><path d="M50 12 L92 48 H8Z" fill="#2F5BD3" ' + L + '/><path d="M41 88 V66 a9 9 0 0 1 18 0 V88Z" fill="#F1BC62" ' + L + '/>';
  ART.lock = '<path d="M30 46 V32 a20 20 0 0 1 40 0 V46" fill="none" stroke="' + K + '" stroke-width="9"/><rect x="18" y="44" width="64" height="48" rx="12" fill="#CFDD3C" ' + L + '/><circle cx="50" cy="64" r="6" fill="' + K + '"/><path d="M50 66 v12" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/>';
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
  TF.draw = function (el, mood, look) { el.innerHTML = TF.dogSVG(mood || 'proud', 'Noodle the dog', look || {}); };
  TF.sticker = sticker; TF.stick = stick; TF.raster = raster; TF.dogArt = dogArt; TF.fontReady = fontReady;
})();
