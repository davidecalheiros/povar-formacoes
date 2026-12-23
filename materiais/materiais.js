(function () {
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }

  document.querySelectorAll('.code').forEach(function (box) {
    var btn = box.querySelector('.copy');
    var pre = box.querySelector('pre');
    if (!btn || !pre) return;
    btn.addEventListener('click', function () {
      var txt = pre.getAttribute('data-copy') || pre.innerText;
      var done = function () {
        btn.textContent = 'Copiado';
        btn.classList.add('ok');
        setTimeout(function () { btn.textContent = 'Copiar'; btn.classList.remove('ok'); }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(txt).then(done, function () { fallback(txt); done(); });
      } else { fallback(txt); done(); }
    });
  });
  function fallback(t) {
    var a = document.createElement('textarea');
    a.value = t; a.style.position = 'fixed'; a.style.opacity = '0';
    document.body.appendChild(a); a.select();
    try { document.execCommand('copy'); } catch (e) {}
    a.remove();
  }

  function group(name, values, guess) {
    var tabs = document.querySelectorAll('.tab[data-' + name + ']');
    if (!tabs.length) return;
    var set = function (v) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset[name] === v ? 'true' : 'false'); });
      document.querySelectorAll('[data-' + name + '-panel]').forEach(function (p) { p.classList.toggle('show', p.getAttribute('data-' + name + '-panel') === v); });
      store('povar-' + name, v);
    };
    var saved = store('povar-' + name);
    set(values.indexOf(saved) > -1 ? saved : guess);
    tabs.forEach(function (t) { t.addEventListener('click', function () { set(t.dataset[name]); }); });
  }
  group('os', ['mac', 'win'], /Win/i.test(navigator.platform || navigator.userAgent) ? 'win' : 'mac');
  group('tool', ['claude', 'codex'], 'claude');

  var list = document.querySelector('.check');
  if (list) {
    var key = 'povar-check-' + (list.dataset.key || location.pathname);
    var state = {};
    try { state = JSON.parse(store(key) || '{}') || {}; } catch (e) { state = {}; }
    var boxes = list.querySelectorAll('input[type=checkbox]');
    var out = document.querySelector('.progress');
    var upd = function () {
      var n = 0; boxes.forEach(function (b) { if (b.checked) n++; });
      if (out) out.textContent = n === boxes.length ? 'Tudo feito. O teu Claude Code está protegido.' : n + ' de ' + boxes.length + ' feitos';
    };
    boxes.forEach(function (b, i) {
      b.checked = !!state[i];
      b.addEventListener('change', function () { state[i] = b.checked; store(key, JSON.stringify(state)); upd(); });
    });
    upd();
  }

  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('on'); });
          var a = map[e.target.id]; if (a) a.classList.add('on');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  var q = document.querySelector('.search');
  if (q) {
    var rows = document.querySelectorAll('.row[data-s]');
    var empty = document.querySelector('.empty');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(), shown = 0;
      rows.forEach(function (r) { var ok = !v || r.dataset.s.indexOf(v) > -1; r.style.display = ok ? '' : 'none'; if (ok) shown++; });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    });
  }
})();
