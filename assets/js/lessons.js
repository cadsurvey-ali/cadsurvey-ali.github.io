/* Lessons page: app tabs, search, groups, player with chapters, watched marks. By Eng. Ali */
(function () {
  var D = document, A = window.CS_LESSONS || {}, I = window.I18N || {}, sh = D.getElementById('lzSheet'), cur = null, from = 0, last = null;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
  function lang() { return D.documentElement.lang === 'en' ? 'en' : 'ar'; }
  function tr(k) { return (I[lang()] || {})['ls.' + k] || ''; }
  function mm(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  var seen = {}; try { seen = JSON.parse(localStorage.getItem('cs_seen') || '{}') || {}; } catch (e) { seen = {}; }

  function marks() {
    $$('.lz').forEach(function (c) { c.classList.toggle('seen', !!seen[c.getAttribute('data-l')]); });
    Object.keys(A).forEach(function (a) {
      var p = D.getElementById('lp-' + a), n = A[a].filter(function (x) { return seen[x.k]; }).length;
      $('[data-seen]', p).textContent = n; $('[data-seenbar]', p).style.width = 100 * n / A[a].length + '%';
    });
  }
  function setHash(h) { try { history.replaceState(null, '', '#' + h); } catch (e) {} }

  /* app tabs */
  var tabs = $$('[data-app-tab]');
  function tab(a) {
    tabs.forEach(function (b) { var on = b.getAttribute('data-app-tab') === a; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    $$('.lz-p').forEach(function (p) { p.hidden = p.id !== 'lp-' + a; });
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { var a = b.getAttribute('data-app-tab'); tab(a); setHash(a); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && D.documentElement.dir === 'rtl') d = -d;
      e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click();
    });
  });

  /* search and groups */
  function norm(s) { return s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); }
  $$('.lz-p').forEach(function (p) {
    var q = $('[data-lq]', p); if (!q) return;
    var g = 'all', cards = $$('.lz', p).map(function (c) { return { el: c, s: norm(c.getAttribute('data-s')) }; });
    function run() {
      var w = norm(q.value).split(/\s+/).filter(Boolean), any = false;
      cards.forEach(function (c) { c.el.hidden = !w.every(function (x) { return c.s.indexOf(x) >= 0; }); });
      $$('.lz-g', p).forEach(function (s) { s.hidden = !(g === 'all' || s.getAttribute('data-g') === g) || !$$('.lz', s).some(function (c) { return !c.hidden; }); if (!s.hidden) any = true; });
      var f = $('.lz-first', p); if (f) f.hidden = !!w.length || g !== 'all';
      $('[data-none]', p).hidden = any;
    }
    function pick(v) { g = v; $$('[data-gf]', p).forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-gf') === g ? 'true' : 'false'); }); }
    q.addEventListener('input', function () { if (q.value) pick('all'); run(); });
    $$('[data-gf]', p).forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-gf')); q.value = ''; run(); }); });
  });

  /* player */
  function find(k) { for (var a in A) for (var i = 0; i < A[a].length; i++) if (A[a][i].k === k) return { a: a, i: i, x: A[a][i] }; return null; }
  function play(s) {
    from = s; var f = D.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + cur.x.id + '?autoplay=1&rel=0&playsinline=1&hl=' + lang() + (s ? '&start=' + s : '');
    f.title = cur.x.n; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    var v = D.getElementById('lzVideo'); v.innerHTML = ''; v.appendChild(f);
    $$('#lzC button').forEach(function (b) { b.setAttribute('aria-current', +b.getAttribute('data-c') === s ? 'true' : 'false'); });
  }
  function fill() {
    if (!cur) return; var x = cur.x, e = lang() === 'en', tg = D.getElementById('lzTag');
    D.getElementById('lzName').textContent = x.n; D.getElementById('lzD').textContent = x[lang()];
    tg.hidden = x.p == null; tg.className = x.p ? 'pro' : 'free'; tg.textContent = x.p ? 'PRO' : tr('free');
    var pr = D.getElementById('lzPro'); pr.hidden = x.p == null; pr.textContent = tr(x.p ? 'proN' : 'freeN');
    D.getElementById('lzTwo').hidden = !x.two;
    D.getElementById('lzG').href = x.g; D.getElementById('lzY').href = 'https://youtu.be/' + x.id;
    var z = D.getElementById('lzZ'); z.hidden = !x.z; if (x.z) z.href = x.z;
    var c = D.getElementById('lzC'); c.innerHTML = ''; c.parentNode.hidden = !x.c.length;
    x.c.forEach(function (h) {
      var b = D.createElement('button'), t = D.createElement('b'), s = D.createElement('span'); b.type = 'button'; b.setAttribute('data-c', h[0]); b.setAttribute('aria-current', h[0] === from ? 'true' : 'false');
      t.className = 'mono'; t.textContent = mm(h[0]); s.dir = 'auto'; s.textContent = h[e ? 2 : 1]; b.appendChild(t); b.appendChild(s);
      b.addEventListener('click', function () { play(h[0]); D.getElementById('lzVideo').scrollIntoView({ block: 'nearest' }); }); c.appendChild(b);
    });
    D.getElementById('lzP').disabled = cur.i === 0; D.getElementById('lzN').disabled = cur.i === A[cur.a].length - 1;
  }
  function open(k) {
    var f = find(k); if (!f) return false;
    if (!sh.classList.contains('open')) last = D.activeElement;
    cur = f; from = 0; tab(f.a); fill(); sh.classList.add('open'); D.body.classList.add('locked'); $('.box', sh).scrollTop = 0; play(0);
    seen[k] = 1; try { localStorage.setItem('cs_seen', JSON.stringify(seen)); } catch (e) {} marks(); setHash(k);
    $('.sh-head [data-lx]', sh).focus({ preventScroll: true }); return true;
  }
  function close() {
    if (!cur) return; var a = cur.a; cur = null; D.getElementById('lzVideo').innerHTML = ''; sh.classList.remove('open'); D.body.classList.remove('locked'); setHash(a);
    if (last && last.focus) last.focus({ preventScroll: true });
  }
  $$('.lz').forEach(function (c) { c.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey) return; if (open(c.getAttribute('data-l'))) e.preventDefault(); }); });
  $$('[data-go]').forEach(function (b) { b.addEventListener('click', function () { open(b.getAttribute('data-go')); }); });
  $$('[data-lx]').forEach(function (b) { b.addEventListener('click', close); });
  D.addEventListener('keydown', function (e) {
    if (!cur) return; if (e.key === 'Escape') return close();
    if (e.key === 'Tab') { var f = $$('button,a[href],iframe', $('.box', sh)).filter(function (x) { return !x.disabled && x.offsetParent; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && D.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  D.getElementById('lzP').addEventListener('click', function () { if (cur && cur.i) open(A[cur.a][cur.i - 1].k); });
  D.getElementById('lzN').addEventListener('click', function () { if (cur && cur.i < A[cur.a].length - 1) open(A[cur.a][cur.i + 1].k); });
  D.addEventListener('cs:lang', fill);

  function hash() { var h = decodeURIComponent(location.hash.slice(1)); if (!h) return; if (D.getElementById('lp-' + h)) { close(); tab(h); setHash(h); } else open(h); }
  addEventListener('hashchange', hash); tab(tabs[0].getAttribute('data-app-tab')); marks(); hash();
})();
