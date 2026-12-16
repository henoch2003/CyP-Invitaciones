// Página pública de Reservas: local → profesional → servicio → fecha → hora → datos → WhatsApp del negocio.
(function () {
  var D = JSON.parse(document.getElementById('rdata').textContent), C = D.cfg, B = D.brand, app = document.getElementById('app');
  var root = document.documentElement.style; root.setProperty('--c', C.color); root.setProperty('--c2', C.color2 || '#121A2E'); if (C.theme === 'light') document.body.classList.add('light');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var WD = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], MO = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var st = { step: 1, local: C.locals[0] ? C.locals[0].id : '', pro: '', service: '', date: '', time: '', taken: null, loading: false, name: '', phone: '', note: '', err: '', sending: false, done: null };
  var mins = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }, hhmm = function (n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + n % 60).slice(-2); };
  function nowL() { var t = new Date(Date.now() + C.tz * 3600000); return { date: t.toISOString().slice(0, 10), min: t.getUTCHours() * 60 + t.getUTCMinutes() }; }
  function addDays(d, n) { return new Date(Date.parse(d + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10); }
  function dow(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function open(d) { return !!C.hours[dow(d)] && C.closedDates.indexOf(d) < 0; }
  function pros() { return C.pros.filter(function (p) { return !p.localIds.length || p.localIds.indexOf(st.local) >= 0; }); }
  function svcMin() { var s = C.services.filter(function (x) { return x.id === st.service; })[0]; return s ? s.minutes : C.slot; }
  function fetchTaken() {
    st.taken = null; st.loading = true; draw();
    fetch('/api/book?slug=' + encodeURIComponent(B.slug) + '&date=' + st.date).then(function (r) { return r.json(); }).then(function (r) { st.taken = r.taken || {}; if (r.error) st.err = r.error; }).catch(function () { st.taken = {}; })
      .then(function () { st.loading = false; if (st.time && slots().indexOf(st.time) < 0) st.time = ''; draw(); });
  }
  function fmtDate(d) { var x = new Date(d + 'T00:00:00Z'); return WD[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MO[x.getUTCMonth()]; }
  var ini = function (n) { return esc(String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase()); };
  function by(list, id) { return list.filter(function (x) { return x.id === id; })[0] || {}; }
  // Todas las horas del día; las ocupadas o pasadas se muestran tachadas
  function allSlots() {
    if (!st.date || !st.taken) return []; var h = C.hours[dow(st.date)], n = nowL(), need = Math.max(1, Math.ceil(svcMin() / C.slot)), busy = {}, out = [];
    Object.keys(st.taken).forEach(function (k) { var p = k.split('|'); if (p[0] !== st.pro) return; var len = Math.max(1, Math.ceil((+st.taken[k] || C.slot) / C.slot)); for (var j = 0; j < len; j++) busy[mins(p[1]) + j * C.slot] = 1; });
    for (var t = mins(h.open); t + need * C.slot <= mins(h.close); t += C.slot) {
      var ok = !(st.date === n.date && t < n.min + (C.minNotice || 0));
      for (var j = 0; j < need; j++) if (busy[t + j * C.slot]) ok = false;
      out.push({ t: hhmm(t), ok: ok });
    }
    return out;
  }
  function slots() { return allSlots().filter(function (x) { return x.ok; }).map(function (x) { return x.t; }); }
  function h12(t) { var m = mins(t), h = Math.floor(m / 60); return (h % 12 || 12) + ':' + t.slice(3) + ' <i>' + (h < 12 ? 'a. m.' : 'p. m.') + '</i>'; }
  function thumb(p, cls) { return p.photo ? '<img class="' + cls + '" src="' + esc(p.photo) + '" alt="">' : '<span class="' + cls + '">' + ini(p.name) + '</span>'; }
  function cta(a, label, on) { return '<div class="bar"><button class="go" data-a="' + a + '"' + (on ? '' : ' disabled') + '><span>' + label + '</span><span aria-hidden="true">→</span></button></div>'; }
  function logo() { return B.avatar ? '<img class="logo" src="' + esc(B.avatar) + '" alt="">' : '<span class="logo">' + ini(B.name) + '</span>'; }
  function nav() {
    return '<nav><span class="brand">' + logo() + '<strong>' + esc(B.name) + '</strong></span><div class="tabs"><button data-a="home"' + (st.step === 1 ? ' class="on"' : '') + '>Inicio</button><button data-a="next"' + (st.step > 1 ? ' class="on"' : '') + (st.pro ? '' : ' disabled') + '>Reservas</button></div></nav>';
  }
  function barberBar() {
    var p = by(C.pros, st.pro), s = by(C.services, st.service);
    return '<div class="who">' + thumb(p, 'mini') + '<p><small>' + (st.step > 2 && s.name ? esc(s.name) + ', ' + s.minutes + ' min' : 'Tu ' + esc(C.proLabel.toLowerCase())) + '</small><b>' + esc(p.name) + '</b></p><button data-a="home">Cambiar</button></div>';
  }
  function home() {
    var ps = pros(); if (!by(ps, st.pro).id) st.pro = ps[0] ? ps[0].id : '';
    var p = by(ps, st.pro), first = String(p.name || '').split(' ')[0];
    var h = C.locals.length > 1 ? '<div class="locals">' + C.locals.map(function (l) { return '<button data-a="local" data-id="' + esc(l.id) + '"' + (st.local === l.id ? ' class="on"' : '') + '>' + esc(l.name) + '</button>'; }).join('') + '</div>' : '';
    if (!p.id) return h + '<p class="hint">No hay ' + esc(C.proLabel.toLowerCase()) + ' en este local.</p>';
    h += '<div class="home"><section class="hero' + (st.swap ? ' swap' : '') + '"><span class="vname" aria-hidden="true">' + esc(first) + '</span>' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' : '<span class="big">' + ini(p.name) + '</span>') + '<p class="role"><b>' + esc(p.name) + '</b>' + esc(p.role || C.proLabel) + '</p><span class="count">' + (ps.indexOf(p) + 1) + ' / ' + ps.length + '</span></section>';
    h += '<div class="side"><h1>Elige tu ' + esc(C.proLabel.toLowerCase()) + '</h1><div class="picker" role="group">' + ps.map(function (x) { return '<button class="pk' + (x.id === st.pro ? ' on' : '') + '" data-a="pro" data-id="' + esc(x.id) + '" aria-pressed="' + (x.id === st.pro) + '">' + thumb(x, 'pkimg') + '<span>' + esc(String(x.name).split(' ')[0]) + '</span></button>'; }).join('') + '</div>';
    h += cta('next', 'Agendar cita', true);
    if (C.wa) h += '<a class="help" href="https://wa.me/' + esc(C.wa) + '" target="_blank" rel="noopener">' + wa() + ' Ayuda por WhatsApp</a>';
    return h + '</div></div>';
  }
  function services() {
    var s = by(C.services, st.service);
    return barberBar() + '<h1>Elige tu servicio</h1><div class="list">' + C.services.map(function (x) {
      var on = x.id === st.service;
      return '<button class="svc' + (on ? ' on' : '') + '" data-a="service" data-id="' + esc(x.id) + '" aria-pressed="' + on + '"><i></i><span><b>' + esc(x.name) + '</b><small>' + esc(x.desc || '') + '</small></span><span class="pr"><b>' + esc(x.price) + '</b><small>' + x.minutes + ' min</small></span>' + (on && x.photo ? '<figure><img src="' + esc(x.photo) + '" alt="">' + (x.caption ? '<figcaption>' + esc(x.caption) + '</figcaption>' : '') + '</figure>' : '') + '</button>';
    }).join('') + '</div>' + cta('next', 'Continuar' + (s.price ? ' · ' + esc(s.price) : ''), !!s.id);
  }
  function when() {
    var t0 = nowL().date, ds = '';
    for (var i = 0; i <= C.daysAhead; i++) { var d = addDays(t0, i), x = new Date(d + 'T00:00:00Z'); ds += '<button class="day' + (st.date === d ? ' on' : '') + '" data-a="date" data-id="' + d + '"' + (open(d) ? '' : ' disabled') + '><small>' + WD[x.getUTCDay()] + '</small><b>' + x.getUTCDate() + '</b><small>' + MO[x.getUTCMonth()] + '</small></button>'; }
    var h = barberBar() + '<h1>¿Cuándo vienes?</h1><div class="days" id="days">' + ds + '</div>';
    if (st.loading) h += '<p class="hint">Buscando horas libres…</p>';
    else if (st.date) {
      var all = allSlots();
      [['Mañana', function (t) { return t < '12:00'; }], ['Tarde', function (t) { return t >= '12:00'; }]].forEach(function (g) {
        var l = all.filter(function (x) { return g[1](x.t); }); if (!l.length) return;
        h += '<h2>' + g[0] + '</h2><div class="slots">' + l.map(function (x) { return '<button data-a="time" data-id="' + x.t + '"' + (st.time === x.t ? ' class="on"' : '') + (x.ok ? '' : ' disabled') + '>' + h12(x.t) + '</button>'; }).join('') + '</div>';
      });
      if (!slots().length) h += '<p class="hint">No quedan horas libres ese día. Prueba con otra fecha.</p>';
    } else h += '<p class="hint">Elige un día para ver las horas libres.</p>';
    return h + (st.err ? '<p class="err" role="alert">' + esc(st.err) + '</p>' : '') + cta('next', 'Continuar', !!st.time);
  }
  function review() {
    var p = by(C.pros, st.pro), s = by(C.services, st.service), l = by(C.locals, st.local);
    var row = function (k, v) { return v ? '<div><span>' + k + '</span><b>' + esc(v) + '</b></div>' : ''; };
    var field = function (f, label, type, ac) { return '<label>' + label + '<input type="' + type + '" autocomplete="' + ac + '" maxlength="' + (f === 'phone' ? 16 : f === 'note' ? 160 : 60) + '" data-f="' + f + '" value="' + esc(st[f]) + '"></label>'; };
    return '<h1>Revisa tu cita</h1><div class="two"><div class="ticket"><div class="face"><p><small>Tu ' + esc(C.proLabel.toLowerCase()) + '</small><b>' + esc(p.name) + '</b></p>' + thumb(p, 'cut') + '<div class="hour">' + h12(st.time) + '</div></div>' + row('Día', fmtDate(st.date)) + row('Servicio', s.name) + row('Precio', s.price) + row('Local', l.name) + '</div><div class="form">' +
      field('name', 'Tu nombre', 'text', 'name') + field('phone', 'Tu celular', 'tel', 'tel') + field('note', 'Nota (opcional)', 'text', 'off') + (st.err ? '<p class="err" role="alert">' + esc(st.err) + '</p>' : '') +
      cta('send', st.sending ? 'Enviando…' : 'Confirmar cita', !(st.sending || D.preview && !D.ready)) + '</div></div>';
  }
  function done() {
    var p = by(C.pros, st.pro), s = by(C.services, st.service), l = by(C.locals, st.local);
    return '<div class="done"><div class="ok">✓</div><h1>¡Listo, ' + esc(st.name.trim().split(' ')[0]) + '!</h1><p>Ya apartamos tu hora. Envía el mensaje por WhatsApp para confirmarla.</p></div><div class="who">' + thumb(p, 'mini') + '<p><b>' + h12(st.time) + '</b><small>' + esc(fmtDate(st.date)) + '</small><small>' + esc((s.name ? s.name + ' con ' : '') + p.name + (s.price ? ' · ' + s.price : '')) + '</small></p></div>' + (l.address ? '<p class="hint">' + esc(l.address) + '</p>' : '') + '<a class="go" href="' + esc(st.done) + '" target="_blank" rel="noopener"><span>' + wa() + ' Abrir WhatsApp</span></a>';
  }
  var shown = 0;
  function draw() {
    var y = window.scrollY, d = document.getElementById('days'), x = d ? d.scrollLeft : 0;
    var body = st.done ? done() : [home, services, when, review][st.step - 1]();
    var bars = st.step > 1 && !st.done ? '<div class="prog"><span>Paso ' + st.step + ' de 4</span>' + [1, 2, 3, 4].map(function (n) { return '<i' + (n <= st.step ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' : '';
    var note = D.preview && !D.ready ? '<p class="note">Vista previa: falta tu WhatsApp, un local y un ' + esc(C.proLabel.toLowerCase()) + '.</p>' : '';
    var enter = shown !== st.step; app.innerHTML = '<main class="s' + st.step + (enter ? ' enter' : '') + '">' + nav() + bars + note + body + '<a class="back" href="/p/' + esc(B.slug) + '">Volver a la tarjeta</a></main>';
    d = document.getElementById('days'); if (d) d.scrollLeft = x;
    window.scrollTo(0, shown === st.step ? y : 0); shown = st.step; st.swap = false;
  }
  function wa() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z"/><path d="M9 8.5c.2 2.6 3.4 5.8 6 6l1.3-1.3-2-1-1 .7c-.8-.4-1.8-1.4-2.2-2.2l.7-1-1-2L9 8.5z" fill="currentColor" stroke="none"/></svg>'; }

  app.addEventListener('input', function (e) { var f = e.target.getAttribute && e.target.getAttribute('data-f'); if (f) st[f] = e.target.value; });
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b || st.sending) return; var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'); st.err = '';
    if (a === 'send') return send();
    if (a === 'date') { st.date = id; st.time = ''; return fetchTaken(); }
    if (a === 'home') { st.step = 1; st.done = null; }
    else if (a === 'local') { st.local = id; st.pro = st.date = st.time = ''; }
    else if (a === 'pro') { st.swap = id !== st.pro; st.pro = id; st.date = st.time = ''; }
    else if (a === 'service') { st.service = id; st.time = ''; }
    else if (a === 'time') st.time = id;
    else if (a === 'next') {
      if (st.done) return;
      if (st.step === 1) st.step = C.services.length ? 2 : 3;
      else if (st.step === 2 && st.service) st.step = 3;
      else if (st.step === 3 && st.time) st.step = 4;
      if (st.step === 3 && st.date) return fetchTaken();
    }
    draw();
  });
  function send() {
    if (st.sending) return; if (st.name.trim().length < 2) { st.err = 'Escribe tu nombre'; return draw(); } if (st.phone.replace(/\D/g, '').length < 7) { st.err = 'Escribe tu número de celular'; return draw(); }
    st.sending = true; st.err = ''; draw();
    fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: B.slug, local: st.local, pro: st.pro, service: st.service, date: st.date, time: st.time, name: st.name, phone: st.phone, note: st.note }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'No se pudo reservar'); return j; }); })
      .then(function (j) { st.done = j.wa; st.sending = false; draw(); window.location.href = j.wa; })
      .catch(function (er) { st.sending = false; st.err = er.message; if (/hora/i.test(er.message)) { st.time = ''; st.step = 3; return fetchTaken(); } draw(); });
  }
  draw();
})();
