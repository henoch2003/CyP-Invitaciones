// Página pública del Catálogo de servicios: secciones, fichas y botón Consultar (WhatsApp con el mensaje ya escrito).
(function () {
  var D = JSON.parse(document.getElementById('sdata').textContent), C = D.cfg, B = D.brand, app = document.getElementById('app');
  document.documentElement.style.setProperty('--gold', C.accent); if (C.theme === 'dark') document.body.classList.add('dark');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function link(it, sec) {
    var t = String(C.msg || '').replace(/\{item\}/g, it.name).replace(/\{section\}/g, sec.title || sec.chip).replace(/\{negocio\}/g, B.name);
    return C.wa ? 'https://wa.me/' + C.wa + '?text=' + encodeURIComponent(t) : '#';
  }
  if (!C.sections.length) { app.innerHTML = '<div class="cat"><div class="bar"><div class="head"><a class="back" href="/p/' + esc(B.slug) + '">' + showIcon('back') + 'Volver</a><h1 class="ttl">' + esc(C.title) + '</h1></div></div><p class="note">Vista previa: agrega al menos una ficha con nombre para verla aquí.</p></div>'; return; }
  var chips = C.sections.map(function (s) { return '<button class="chip" type="button" data-id="' + esc(s.id) + '">' + esc(s.chip || s.title) + '</button>'; }).join('');
  var secs = C.sections.map(function (s) {
    return '<section class="sec" id="s-' + esc(s.id) + '" aria-labelledby="t-' + esc(s.id) + '"><div class="sh"><span class="si">' + showIcon(s.icon) + '</span><div><h2 class="st" id="t-' + esc(s.id) + '">' + esc(s.title || s.chip) + '</h2>' + (s.sub ? '<p class="ss">' + esc(s.sub) + '</p>' : '') + '</div></div><hr class="rule"><ul class="grid">' +
      s.items.map(function (it) {
        return '<li class="card">' + (it.photo ? '<img class="shot" loading="lazy" alt="' + esc(it.name) + '" src="' + esc(it.photo) + '">' : '<div class="ph" aria-hidden="true">' + showIcon(s.icon) + '</div>') + '<h3>' + esc(it.name) + '</h3>' + (it.desc ? '<p>' + esc(it.desc) + '</p>' : '') + (it.price ? '<span class="pr">' + esc(it.price) + '</span>' : '') +
          '<a class="ask" href="' + esc(link(it, s)) + '" target="_blank" rel="noopener">' + showIcon('wa') + esc(C.button) + '</a></li>';
      }).join('') + '</ul></section>';
  }).join('');
  var note = D.preview && !D.ready ? '<p class="note">Vista previa: falta tu WhatsApp o agregar al menos una ficha.</p>' : '';
  app.innerHTML = '<div class="cat"><div class="bar"><div class="head"><a class="back" href="/p/' + esc(B.slug) + '">' + showIcon('back') + 'Volver</a><h1 class="ttl">' + esc(C.title) + '</h1>' + (B.avatar ? '<img class="brand" src="' + esc(B.avatar) + '" alt="' + esc(B.name) + '">' : '') + '</div>' +
    (C.sections.length > 1 ? '<nav class="chips" id="chips" aria-label="Secciones">' + chips + '</nav>' : '') + '</div>' + note + (C.intro ? '<p class="intro">' + esc(C.intro) + '</p>' : '') + secs + '<p class="foot">' + esc(B.name) + '</p></div><div class="toast" id="toast" role="status" aria-live="polite"></div>';
  var bar = app.querySelector('.bar'), box = document.getElementById('chips'), reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, tm;
  app.addEventListener('click', function (e) {
    var a = e.target.closest('a.ask'); if (a && a.getAttribute('href') === '#') { e.preventDefault(); var t = document.getElementById('toast'); t.textContent = 'Falta configurar el WhatsApp'; t.classList.add('show'); clearTimeout(tm); tm = setTimeout(function () { t.classList.remove('show'); }, 2000); return; }
    var c = e.target.closest('.chip'); if (!c) return; var el = document.getElementById('s-' + c.getAttribute('data-id')); if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + pageYOffset - bar.offsetHeight - 14, behavior: reduce ? 'auto' : 'smooth' });
  });
  var tick = false, last = '';
  function spy() {
    tick = false; if (!box) return; var line = bar.getBoundingClientRect().bottom + 30, cur = C.sections[0].id;
    C.sections.forEach(function (s) { if (document.getElementById('s-' + s.id).getBoundingClientRect().top <= line) cur = s.id; });
    box.querySelectorAll('.chip').forEach(function (c) { if (c.getAttribute('data-id') === cur) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); });
    if (cur !== last) { last = cur; var on = box.querySelector('[aria-current]'); if (on) box.scrollTo({ left: on.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' }); }
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(spy); } }, { passive: true }); spy();
})();
