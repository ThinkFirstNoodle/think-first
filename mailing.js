// "Join the mailing list": a signup block above the footer, plus a one-time pop-up for first visits.
// Saves to Supabase (join_mailing_list, migration 020). Uses the page's own colours, light and dark.
// The pop-up: shows every time someone opens the site (once per visit, not on every page), after ~8 s or
// halfway down the page (never during the intro). Never again after joining; "Don't show today" hides it until tomorrow.
(function () {
  var URL = 'https://hyujrbcifcpveqbzuryw.supabase.co', KEY = 'sb_publishable_UOC6tf-0ZGvXzwKPXIGhtw_4Woa8hfc';
  var page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  var LS = 'tf-mailing';
  function get() { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } }
  function set(v) { try { localStorage.setItem(LS, JSON.stringify(v)); } catch (e) {} }
  var today = function () { return new Date().toDateString(); };
  var hidden = function () { var st = get(); if (st.joined) return true; if (st.noDay === today()) return true; try { return sessionStorage.getItem('tf-mlp') === '1'; } catch (e) { return false; } };

  var css = '.ml{max-width:980px;margin:56px auto 8px;padding:0 20px}' +
    '.ml-card{position:relative;overflow:hidden;display:flex;gap:28px;align-items:center;flex-wrap:wrap;background:var(--card,#fff);border:1px solid var(--rule,#e5e5e5);border-radius:28px;padding:30px 34px}' +
    '.ml-card::before{content:"";position:absolute;right:-70px;top:-90px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(207,221,60,.35),transparent 70%);animation:mlFloat 8s ease-in-out infinite alternate;pointer-events:none}' +
    '@keyframes mlFloat{to{transform:translate(-40px,30px) scale(1.2)}}' +
    '.ml-dog{width:86px;flex:none}.ml-dog img{width:100%;display:block;transition:transform .3s}.ml-card:hover .ml-dog img{transform:rotate(-6deg) scale(1.05)}' +
    '.ml-t{flex:1;min-width:220px;position:relative}.ml-t h3{margin:0 0 6px;font-size:26px;letter-spacing:-.02em;color:var(--ink,#1d1d1f)}.ml-t p{margin:0;color:var(--ink2,#6e6e73);font-size:15px;line-height:1.5}' +
    '.ml-f{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 100%;position:relative}' +
    '.ml-f input{flex:1 1 220px;width:auto;min-width:0;border:1.5px solid var(--rule,#ddd);background:var(--paper,#fff);color:var(--ink,#1d1d1f);border-radius:999px;padding:13px 18px;font:inherit;font-size:15px;outline:none;transition:border-color .2s,box-shadow .2s}' +
    '.ml-f input:focus{border-color:var(--ink,#1d1d1f);box-shadow:0 0 0 4px rgba(207,221,60,.35)}' +
    '.ml-f button{border:0;border-radius:999px;padding:13px 22px;font:inherit;font-weight:650;font-size:15px;white-space:nowrap;cursor:pointer;background:var(--ink,#1d1d1f);color:var(--paper,#fff);transition:transform .18s,box-shadow .18s;position:relative;overflow:hidden}' +
    '.ml-f button:hover{transform:translateY(-2px);box-shadow:0 10px 22px -10px rgba(0,0,0,.45)}.ml-f button:active{transform:scale(.95)}.ml-f button:disabled{opacity:.6}' +
    '.ml-msg{flex-basis:100%;margin:10px 0 0;font-size:14px;color:var(--ink2,#6e6e73);min-height:1.3em}' +
    '.ml-ok{display:flex;align-items:center;gap:12px;font-weight:650;font-size:17px;color:var(--ink,#1d1d1f);animation:mlPop .5s cubic-bezier(.2,.9,.3,1.4)}' +
    '.ml-ok b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#CFDD3C;color:#1F1B16;font-size:20px;flex:none}' +
    '@keyframes mlPop{from{transform:scale(.6);opacity:0}}' +
    '.ml-shake{animation:mlShake .4s}@keyframes mlShake{25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}' +
    // pop-up
    '.mlp,.mlp *,.ml,.ml *,.ml-in,.ml-in *{box-sizing:border-box}' +
    '.ml-in{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:0 auto 22px;max-width:720px;padding:0 16px}' +
    '.ml-in .lbl{font-weight:650;font-size:15px;color:var(--ink,#1d1d1f);display:flex;align-items:center;gap:8px}.ml-in .lbl img{width:30px}' +
    '.ml-in .ml-f{flex:0 1 420px;flex-wrap:nowrap}.ml-in .ml-f input{padding:10px 16px;font-size:14.5px}.ml-in .ml-f button{padding:10px 18px;font-size:14.5px}' +
    '.ml-in .ml-msg{position:absolute;left:0;top:100%;margin-top:4px;font-size:13px}.ml-in .ml-ok{font-size:15px}.ml-in .ml-ok b{width:28px;height:28px;font-size:15px}' +
    '@media (max-width:600px){.ml-in .ml-f{flex-basis:100%}}' +
    '.mlp{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:20px;background:rgba(15,20,18,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:mlFade .3s ease}' +
    '@keyframes mlFade{from{opacity:0}}' +
    '.mlp-box{position:relative;width:min(460px,100%);background:var(--card,#fff);color:var(--ink,#1d1d1f);border:1px solid var(--rule,#e5e5e5);border-radius:30px;padding:30px 30px 24px;text-align:center;box-shadow:0 30px 70px -20px rgba(0,0,0,.45);overflow:hidden;animation:mlRise .45s cubic-bezier(.2,.9,.3,1.25)}' +
    '@keyframes mlRise{from{transform:translateY(30px) scale(.94);opacity:0}}' +
    '.mlp-box::before{content:"";position:absolute;left:50%;top:-120px;width:320px;height:240px;margin-left:-160px;border-radius:50%;background:radial-gradient(circle,rgba(207,221,60,.45),transparent 70%);pointer-events:none}' +
    '.mlp-dog{position:relative;width:120px;margin:-6px auto 6px;animation:mlHop 1.6s ease-in-out .5s infinite}' +
    '.mlp-dog img{width:100%;display:block}@keyframes mlHop{0%,70%,100%{transform:none}80%{transform:translateY(-10px) rotate(-4deg)}90%{transform:translateY(0)}}' +
    '.mlp h3{position:relative;margin:0 0 8px;font-size:28px;letter-spacing:-.02em}' +
    '.mlp p.l{position:relative;margin:0 0 18px;color:var(--ink2,#6e6e73);font-size:15px;line-height:1.5}' +
    '.mlp .ml-f{justify-content:center}.mlp .ml-f input{flex-basis:100%}.mlp .ml-f button{flex-basis:100%}' +
    '.mlp .ml-ok{justify-content:center;margin:6px 0 4px}' +
    '.mlp-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:transparent;color:var(--ink2,#6e6e73);font-size:22px;cursor:pointer;transition:background .2s,transform .2s}' +
    '.mlp-x:hover{background:var(--paper2,#f0f0f0);transform:rotate(90deg)}' +
    '.mlp-no{display:inline-block;margin-top:12px;background:none;border:0;color:var(--ink3,#86868b);font:inherit;font-size:13.5px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}' +
    '.mlp-fine{margin:10px 0 0;font-size:12px;color:var(--ink3,#86868b)}' +
    '@media (max-width:600px){.mlp{place-items:end center;padding:0}.mlp-box{border-radius:28px 28px 0 0;width:100%;animation:mlUp .4s cubic-bezier(.2,.9,.3,1.1)}@keyframes mlUp{from{transform:translateY(100%)}}}' +
    '@media (prefers-reduced-motion:reduce){.mlp,.mlp-box,.mlp-dog{animation:none!important}}';

  var FORM = '<form class="ml-f" novalidate><input type="email" name="email" placeholder="you@example.com" autocomplete="email" aria-label="Email address" required><button type="submit">Join the list</button><p class="ml-msg" role="status"></p></form>';

  // Wires a signup form. done(result) runs after a successful join.
  function wire(f, done) {
    var inp = f.querySelector('input'), btn = f.querySelector('button'), msg = f.querySelector('.ml-msg');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = inp.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { msg.textContent = 'That email doesn’t look right.'; f.classList.remove('ml-shake'); void f.offsetWidth; f.classList.add('ml-shake'); inp.focus(); return; }
      btn.disabled = true; btn.textContent = 'Joining…'; msg.textContent = '';
      fetch(URL + '/rest/v1/rpc/join_mailing_list', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_email: em, p_source: page + (f.closest('.mlp') ? '-popup' : '') }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.message || 'Something went wrong'); return j; }); })
        .then(function (res) {
          set({ joined: Date.now() });
          f.outerHTML = '<div class="ml-ok"><b>✓</b>' + (res === 'already' ? 'You’re already on the list. Noodle remembers you!' : 'You’re on the list! Noodle will be in touch.') + '</div>';
          if (done) done(res);
        })
        .catch(function (err) { btn.disabled = false; btn.textContent = 'Join the list'; msg.textContent = /look right/.test(err.message) ? 'That email doesn’t look right.' : 'Couldn’t join right now. Try again in a minute.'; });
    });
  }

  function popup() {
    if (document.querySelector('.mlp')) return;
    if (hidden()) return;
    try { sessionStorage.setItem('tf-mlp', '1'); } catch (e) {} // once per visit
    var last = document.activeElement;
    var w = document.createElement('div'); w.className = 'mlp'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'mlpT');
    w.innerHTML = '<div class="mlp-box"><button class="mlp-x" aria-label="Close">×</button><div class="mlp-dog"><img src="/email/noodle-happy.png" alt=""></div>' +
      '<h3 id="mlpT">Want Noodle news?</h3><p class="l">New tricks, Family Plus and Schools updates. A few emails a year, never spam.</p>' + FORM +
      '<button class="mlp-no" type="button">Don’t show today</button><p class="mlp-fine">Unsubscribe any time by replying to any email.</p></div>';
    document.body.appendChild(w);
    var close = function (no) {
      if (no) { var s = get(); s.noDay = today(); set(s); }
      document.removeEventListener('keydown', onKey);
      w.style.transition = 'opacity .2s'; w.style.opacity = '0'; setTimeout(function () { w.remove(); if (last && last.focus) last.focus(); }, 200);
    };
    var onKey = function (e) { if (e.key === 'Escape') close(false); };
    document.addEventListener('keydown', onKey);
    w.querySelector('.mlp-x').onclick = function () { close(false); };
    w.querySelector('.mlp-no').onclick = function () { close(true); };
    w.addEventListener('click', function (e) { if (e.target === w) close(false); });
    wire(w.querySelector('form'), function () {
      var no = w.querySelector('.mlp-no'), fine = w.querySelector('.mlp-fine'); if (no) no.remove(); if (fine) fine.remove();
      setTimeout(function () { close(false); }, 2400);
      var b = document.querySelector('.ml .ml-f'); if (b) b.outerHTML = '<div class="ml-ok"><b>✓</b>You’re on the list! Noodle will be in touch.</div>';
    });
    setTimeout(function () { var i = w.querySelector('input'); if (i && matchMedia('(min-width:601px)').matches) i.focus(); }, 350);
  }

  // Show the pop-up once the visitor has settled in: after 12 s, or once they're halfway down the page.
  function schedule() {
    if (hidden()) return;
    var shown = false, t0 = Date.now();
    var go = function () {
      if (shown) return;
      // wait while an intro, a menu or another dialog is open
      if (document.querySelector('.tfi, [role=dialog]:not(.mlp), dialog[open]') || document.documentElement.classList.contains('tfi-pre')) return setTimeout(go, 2000);
      shown = true; window.removeEventListener('scroll', onScroll); popup();
    };
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      if (Date.now() - t0 > 4000 && h > 0 && scrollY / h > 0.5) go();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(go, 8000);
  }

  function build() {
    var stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);
    var spot = document.querySelector('[data-ml-inline]');
    if (spot) { // compact one-line signup at a chosen place (used instead of the footer card)
      spot.className = 'ml'; spot.id = 'mailing'; spot.style.margin = '0 auto 28px';
      spot.innerHTML = '<div class="ml-card"><div class="ml-dog"><img src="/email/noodle-happy.png" alt=""></div><div class="ml-t"><h3>Get Noodle news</h3><p>New tricks, Family Plus and Schools updates. A few emails a year, never spam.</p></div>' + FORM + '</div>';
      if (get().joined) spot.querySelector('.ml-f').outerHTML = '<div class="ml-ok"><b>✓</b>You’re on the list. Thanks!</div>';
      else wire(spot.querySelector('form'));
    }
    var foot = document.getElementById('uc') ? null : document.querySelector('footer');
    if (!spot && foot && !document.querySelector('.ml')) {
      var s = document.createElement('section'); s.className = 'ml'; s.id = 'mailing';
      s.innerHTML = '<div class="ml-card"><div class="ml-dog"><img src="/email/noodle-happy.png" alt=""></div>' +
        '<div class="ml-t"><h3>Get Noodle news</h3><p>New tricks, Family Plus and Schools updates. A few emails a year, never spam.</p></div>' + FORM + '</div>';
      foot.parentNode.insertBefore(s, foot);
      if (get().joined) s.querySelector('.ml-f').outerHTML = '<div class="ml-ok"><b>✓</b>You’re on the list. Thanks!</div>';
      else wire(s.querySelector('form'));
    }
    if (!/[?&]nopopup/.test(location.search) && !document.getElementById('uc')) schedule();
  }
  window.TFMailingPopup = popup; // for testing: TFMailingPopup()
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
