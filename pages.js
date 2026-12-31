// Schools and families pages: header, sticker heroes, the pretend class, version log.
(function () {
  'use strict';
  var TF = window.TF, root = document.documentElement, motion = root.classList.contains('motion');
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  ['#navDog', '#lapDog', '#digDog'].forEach(function (s) { if ($(s)) TF.draw($(s)); });

  // Header
  var hd = $('.hd'), menu = $('.menu'), last = 0;
  menu.onclick = function () { menu.setAttribute('aria-expanded', hd.classList.toggle('open')); };
  $('.nav').addEventListener('click', function () { hd.classList.remove('open'); menu.setAttribute('aria-expanded', false); });
  var tops = $$('.top');
  function scroll() {
    var y = scrollY; hd.classList.toggle('solid', y > innerHeight - 80); hd.classList.toggle('away', y > last && y > innerHeight); last = y;
    if (motion && y < innerHeight * 1.2) tops.forEach(function (t) { t.style.setProperty('--o', Math.min(1, y / innerHeight).toFixed(3)); });
  }
  addEventListener('scroll', scroll, { passive: true }); scroll();

  // Sticker heroes: [sticker, x, y, width, turn]; x, y = % of the screen from the middle
  var HERO = {
    schools: {
      pc: [['dGlasses', -37, -26, 19, -7], ['apple', 25, -35, 7, 10], ['dCrown', 39, -20, 15, 7], ['code', -14, -38, 11, -6], ['ruler', 46, 8, 9, 0], ['dHead', -39, 28, 17, 6], ['paper', -46, 2, 8, -9], ['bell', 8, -40, 6.5, 8], ['dScarf', 35, 31, 20, -5], ['pencil', -21, 38, 7.5, 0], ['clock', 14, 41, 9.5, 5], ['bulb', -4, 42, 6, -8]],
      mo: [['dGlasses', -25, -34, 44, -7], ['dCrown', 30, -28, 34, 7], ['code', 14, -38, 24, 6], ['apple', 3, -26.500, 12, -10], ['dScarf', 24, 38, 44, -5], ['dHead', -28, 34, 36, 6], ['pencil', -4, 35, 12, 0], ['bell', 42, 24, 13, 8], ['ruler', -2, 45, 18, 0]]
    },
    families: {
      pc: [['cone', -38, 17, 11, -8], ['cone', 38, 17, 12, 7], ['house', 36, -20, 12, 6], ['heart', -28, -14, 7, -10], ['phone', -42, -8, 9, -9], ['bone', 26, 24, 8, 10], ['lock', 46, -4, 7, 8], ['tennis', -25, 25, 6, 0]],
      mo: [['cone', -34, 31, 22, -8], ['cone', 35, 31, 21, 7], ['house', 32, -24, 26, 6], ['phone', -34, -23, 24, -9]]
    }
  }, small = innerWidth <= 820;
  var where = document.body.classList.contains('schools') ? 'schools' : 'families', first = tops[0];
  function build() {
    $$('.st', first).forEach(function (e) { e.remove(); });
    return HERO[where][small ? 'mo' : 'pc'].map(function (p) {
      var d = document.createElement('div'), im = new Image(); d.className = 'st'; im.alt = ''; d.setAttribute('aria-hidden', 'true');
      d.style.cssText = '--x:' + p[1] + ';--y:' + p[2] + ';--r:' + p[4] + ';width:' + p[3] + 'vw'; TF.stick(p[0], im); d.appendChild(im); first.insertBefore(d, first.firstChild); return TF.sticker(p[0]);
    });
  }
  TF.fontReady.then(function () {
    Promise.race([Promise.all(build()), new Promise(function (r) { setTimeout(r, 1500); })]).then(function () { first.offsetWidth; first.classList.add('go'); });
    $$('img[data-s]').forEach(function (im) { TF.stick(im.dataset.s, im); });
  });
  addEventListener('resize', function () { if (small !== innerWidth <= 820) { small = !small; build(); } });
  $$('.uc-tape').forEach(function (t, i) { t.textContent = new Array(12).join(i ? 'good things take digging · ' : 'dog at work · under construction · '); });

  // Video loads from YouTube only when pressed
  var vid = $('.vid');
  if (vid) vid.onclick = function () { vid.onclick = null; vid.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/6xaageFa-WU?autoplay=1&rel=0" title="Think First for Schools in 1 minute" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; };

  // The pretend class
  var desk = $('#desk');
  if (desk) {
    var LOOKS = ['dBow', 'dGlasses', 'dParty', 'dGlas2', 'dHead', 'dCrown2', 'dScarf', 'dBand', 'dCrown', 'dFlower', 'dMope', 'dBall'], SUB = ['Biology', 'History', 'Maths', 'English', 'Physics'], box = $('.kids'), bell = $('#bell'), live = $('.live', desk);
    var kids = LOOKS.map(function (n) { var d = document.createElement('div'), im = new Image(), tag = document.createElement('i'); d.className = 'kid'; im.alt = ''; TF.stick(n, im); d.appendChild(im); d.appendChild(tag); box.appendChild(d); return d; });
    bell.onclick = function () {
      var order = kids.slice().sort(function () { return Math.random() - .5; }), yes = 0, no = 0, left = kids.length, wait = motion ? 1 : 0;
      kids.forEach(function (k) { delete k.dataset.s; }); $('#yes').textContent = $('#no').textContent = 0; bell.disabled = true; desk.classList.add('on'); live.textContent = 'Class is live';
      order.forEach(function (k, i) {
        setTimeout(function () { k.lastChild.textContent = 'asks about ' + SUB[i % SUB.length]; if (motion) k.dataset.s = 'ask'; }, wait * (200 + i * 420));
        setTimeout(function () {
          var skip = i === 4 || i === 9; k.dataset.s = skip ? 'no' : 'yes'; k.lastChild.textContent = skip ? 'skipped' : 'tried first'; if (skip) $('#no').textContent = ++no; else $('#yes').textContent = ++yes;
          if (!--left) { bell.disabled = false; bell.textContent = 'Run it again'; live.textContent = 'Class ended. Nothing is being shared.'; desk.classList.remove('on'); }
        }, wait * (1300 + i * 420));
      });
    };
  }

  // What's new
  function log(all) {
    $('#log').innerHTML = CHANGES.slice(0, all ? 99 : 2).map(function (c) { return '<article class="ver"><header><h3>Version ' + c[0] + '</h3><time datetime="' + c[1] + '">' + new Date(c[1] + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '</time></header><ul>' + c[2].map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul></article>'; }).join('');
    $('#moreLog').hidden = all || CHANGES.length <= 2;
  }
  $('#moreLog').onclick = function () { log(true); }; log(false);
})();
