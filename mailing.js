// "Join the mailing list": adds a signup block above the footer on any page that loads this script.
// Saves to Supabase (join_mailing_list, migration 020). Uses the page's own colours, light and dark.
(function () {
  var URL = 'https://hyujrbcifcpveqbzuryw.supabase.co', KEY = 'sb_publishable_UOC6tf-0ZGvXzwKPXIGhtw_4Woa8hfc';
  var page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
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
    '.ml-ok b{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#CFDD3C;color:#1F1B16;font-size:20px}' +
    '@keyframes mlPop{from{transform:scale(.6);opacity:0}}' +
    '.ml-shake{animation:mlShake .4s}@keyframes mlShake{25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}' +
    '.ml-small{font-size:12.5px;color:var(--ink3,#86868b);margin-top:8px}';
  function build() {
    var foot = document.querySelector('footer'); if (!foot || document.querySelector('.ml')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var s = document.createElement('section'); s.className = 'ml'; s.id = 'mailing';
    s.innerHTML = '<div class="ml-card"><div class="ml-dog"><img src="/email/noodle-happy.png" alt=""></div>' +
      '<div class="ml-t"><h3>Get Noodle news</h3><p>New tricks, Family Plus and Schools updates. A few emails a year, never spam.</p></div>' +
      '<form class="ml-f" novalidate><input type="email" name="email" placeholder="you@example.com" autocomplete="email" aria-label="Email address" required><button type="submit">Join the list</button>' +
      '<p class="ml-msg" role="status"></p></form></div>';
    foot.parentNode.insertBefore(s, foot);
    var f = s.querySelector('form'), inp = f.querySelector('input'), btn = f.querySelector('button'), msg = f.querySelector('.ml-msg');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var em = inp.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { msg.textContent = 'That email doesn’t look right.'; f.classList.remove('ml-shake'); void f.offsetWidth; f.classList.add('ml-shake'); inp.focus(); return; }
      btn.disabled = true; btn.textContent = 'Joining…'; msg.textContent = '';
      fetch(URL + '/rest/v1/rpc/join_mailing_list', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_email: em, p_source: page }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.message || 'Something went wrong'); return j; }); })
        .then(function (res) {
          f.outerHTML = '<div class="ml-ok"><b>✓</b>' + (res === 'already' ? 'You’re already on the list. Noodle remembers you!' : 'You’re on the list! Noodle will be in touch.') + '</div>';
        })
        .catch(function (err) { btn.disabled = false; btn.textContent = 'Join the list'; msg.textContent = /look right/.test(err.message) ? 'That email doesn’t look right.' : 'Couldn’t join right now. Try again in a minute.'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
