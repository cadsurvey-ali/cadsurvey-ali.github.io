/* App guides — search, PDF (print) and the active section tile. Built 21-11. */
(function () {
  var D = document, q = D.getElementById('gq'), none = D.getElementById('gnone');
  function norm(s) { return (s || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي'); }
  var items = [].slice.call(D.querySelectorAll('.gq,.gout'));
  items.forEach(function (el) { el._s = norm(el.getAttribute('data-s') + ' ' + el.textContent); });
  function run() {
    var v = norm(q.value.trim()), any = false;
    items.forEach(function (el) { var ok = !v || v.split(/\s+/).every(function (w) { return el._s.indexOf(w) >= 0; }); el.hidden = !ok; if (ok) any = true; });
    [].forEach.call(D.querySelectorAll('.gsec'), function (s) {
      var vis = s.querySelectorAll('.gq:not([hidden]),.gout:not([hidden])').length; s.hidden = !vis;
      var t = D.querySelector('.gtile[data-g="' + s.id + '"]'); if (t) { t.classList.toggle('off', !vis); var c = t.querySelector('.gtc'); if (c) c.textContent = vis; }
    });
    none.hidden = any;
  }
  if (q) { q.addEventListener('input', run); var h = location.hash.match(/^#q=(.+)/); if (h) { q.value = decodeURIComponent(h[1]); run(); } }
  function ph(l) { if (q) q.placeholder = l === 'en' ? 'Search the guide… (e.g. PDF, area, RFI)' : 'ابحث في الدليل… (مثلاً: PDF، منطقة، RFI)'; }
  D.addEventListener('cs:lang', function (e) { ph(e.detail); }); ph(D.documentElement.lang);
  var pdf = D.getElementById('gpdf');
  if (pdf) pdf.addEventListener('click', function () { if (q && q.value) { q.value = ''; run(); } setTimeout(function () { window.print(); }, 60); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { [].forEach.call(D.querySelectorAll('.gtile'), function (t) { t.classList.toggle('on', t.getAttribute('data-g') === e.target.id); }); } });
    }, { rootMargin: '-30% 0px -60% 0px' });
    [].forEach.call(D.querySelectorAll('.gsec'), function (s) { io.observe(s); });
  }
})();
