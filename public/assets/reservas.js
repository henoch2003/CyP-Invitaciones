// Página pública de Reservas: local → profesional → servicio → fecha → hora → datos → WhatsApp del negocio.
(function () {
  var D = JSON.parse(document.getElementById('rdata').textContent), C = D.cfg, B = D.brand, app = document.getElementById('app');
  document.documentElement.style.setProperty('--c', C.color); if (C.theme === 'light') document.body.classList.add('light');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var WD = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], MO = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var st = { local: C.locals.length === 1 ? C.locals[0].id : '', pro: '', service: '', date: '', time: '', taken: null, loading: false, name: '', phone: '', note: '', err: '', sending: false, done: null };
  var mins = function (t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }, hhmm = function (n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + n % 60).slice(-2); };
  function nowL() { var t = new Date(Date.now() + C.tz * 3600000); return { date: t.toISOString().slice(0, 10), min: t.getUTCHours() * 60 + t.getUTCMinutes() }; }
  function addDays(d, n) { return new Date(Date.parse(d + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10); }
  function dow(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function open(d) { return !!C.hours[dow(d)] && C.closedDates.indexOf(d) < 0; }
  function pros() { return C.pros.filter(function (p) { return !p.localIds.length || p.localIds.indexOf(st.local) >= 0; }); }
  function svcMin() { var s = C.services.filter(function (x) { return x.id === st.service; })[0]; return s ? s.minutes : C.slot; }
  function slots() {
    if (!st.date || !st.taken) return []; var h = C.hours[dow(st.date)], n = nowL(), need = Math.max(1, Math.ceil(svcMin() / C.slot)), busy = {}, out = [];
    Object.keys(st.taken).forEach(function (k) { var p = k.split('|'); if (p[0] !== st.pro) return; var len = Math.max(1, Math.ceil((+st.taken[k] || C.slot) / C.slot)); for (var j = 0; j < len; j++) busy[mins(p[1]) + j * C.slot] = 1; });
    for (var t = mins(h.open); t + need * C.slot <= mins(h.close); t += C.slot) {
      if (st.date === n.date && t < n.min + (C.minNotice || 0)) continue; var ok = true;
      for (var j = 0; j < need; j++) if (busy[t + j * C.slot]) { ok = false; break; }
      if (ok) out.push(hhmm(t));
    }
    return out;
  }
  function fetchTaken() {
    st.taken = null; st.loading = true; draw();
    fetch('/api/book?slug=' + encodeURIComponent(B.slug) + '&date=' + st.date).then(function (r) { return r.json(); }).then(function (r) { st.taken = r.taken || {}; if (r.error) st.err = r.error; }).catch(function () { st.taken = {}; })
      .then(function () { st.loading = false; if (st.time && slots().indexOf(st.time) < 0) st.time = ''; draw(); });
  }
  function fmtDate(d) { var x = new Date(d + 'T00:00:00Z'); return WD[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MO[x.getUTCMonth()]; }
  var ini = function (n) { return esc(String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase()); };

  function draw() {
    var y = window.scrollY, h = '<header class="top">' + (B.avatar ? '<img class="av" src="' + esc(B.avatar) + '" alt="">' : '<div class="av" aria-hidden="true">' + ini(B.name) + '</div>') + '<h1>' + esc(C.title) + '</h1><p>' + esc(B.name) + (C.subtitle ? ' · ' + esc(C.subtitle) : '') + '</p></header><main class="wrap">';
    if (D.preview && !D.ready) h += '<div class="note">Vista previa: para recibir reservas falta tu WhatsApp, al menos un local y un ' + esc(C.proLabel.toLowerCase()) + '.</div>';
    if (st.done) {
      h += '<section class="box done"><div class="ok">✓</div><h2>¡Reserva lista!</h2><p>Para confirmarla, envía el mensaje por WhatsApp. Ya apartamos tu hora.</p><a class="go" href="' + esc(st.done) + '" target="_blank" rel="noopener">' + wa() + ' Abrir WhatsApp</a></section><a class="back" href="/p/' + esc(B.slug) + '">← Volver a la tarjeta</a></main>';
      app.innerHTML = h; return;
    }
    var n = 0, num = function () { return '<b>' + (++n) + '</b>'; };
    if (C.locals.length > 1) {
      h += '<section class="box"><h2>' + num() + ' Elige el local</h2><div class="opts">' + C.locals.map(function (l) { return '<button class="opt' + (st.local === l.id ? ' on' : '') + '" data-a="local" data-id="' + esc(l.id) + '"><span class="ic">📍</span><span class="t"><b>' + esc(l.name) + '</b>' + (l.address ? '<small>' + esc(l.address) + '</small>' : '') + '</span></button>'; }).join('') + '</div></section>';
    }
    if (st.local) {
      var ps = pros();
      h += '<section class="box"><h2>' + num() + ' Elige tu ' + esc(C.proLabel.toLowerCase()) + '</h2>' + (ps.length ? '<div class="opts">' + ps.map(function (p) { return '<button class="opt' + (st.pro === p.id ? ' on' : '') + '" data-a="pro" data-id="' + esc(p.id) + '"><span class="ic">' + ini(p.name) + '</span><span class="t"><b>' + esc(p.name) + '</b></span></button>'; }).join('') + '</div>' : '<p class="hint">No hay ' + esc(C.proLabel.toLowerCase()) + ' en este local.</p>') + '</section>';
    }
    if (st.pro && C.services.length) {
      h += '<section class="box"><h2>' + num() + ' ¿Qué servicio quieres?</h2><div class="opts">' + C.services.map(function (s) { return '<button class="opt' + (st.service === s.id ? ' on' : '') + '" data-a="service" data-id="' + esc(s.id) + '"><span class="ic">✂</span><span class="t"><b>' + esc(s.name) + '</b><small>' + s.minutes + ' min</small></span><span class="pr">' + esc(s.price) + '</span></button>'; }).join('') + '</div></section>';
    }
    if (st.pro && (!C.services.length || st.service)) {
      var t0 = nowL().date, ds = ''; for (var i = 0; i <= C.daysAhead; i++) { var d = addDays(t0, i), x = new Date(d + 'T00:00:00Z'); ds += '<button class="day' + (st.date === d ? ' on' : '') + '" data-a="date" data-id="' + d + '"' + (open(d) ? '' : ' disabled') + '><small>' + (i === 0 ? 'hoy' : WD[x.getUTCDay()]) + '</small><b>' + x.getUTCDate() + '</b><small>' + MO[x.getUTCMonth()] + '</small></button>'; }
      h += '<section class="box"><h2>' + num() + ' Elige la fecha</h2><div class="days" id="days">' + ds + '</div></section>';
    }
    if (st.date) {
      var sl = slots();
      h += '<section class="box"><h2>' + num() + ' Elige la hora</h2>' + (st.loading ? '<p class="hint">Buscando horas libres…</p>' : sl.length ? '<div class="slots">' + sl.map(function (t) { return '<button class="slot' + (st.time === t ? ' on' : '') + '" data-a="time" data-id="' + t + '">' + t + '</button>'; }).join('') + '</div>' : '<p class="hint">No quedan horas libres ese día. Prueba con otra fecha.</p>') + '</section>';
    }
    if (st.time) {
      var L = C.locals.filter(function (l) { return l.id === st.local; })[0] || {}, P = C.pros.filter(function (p) { return p.id === st.pro; })[0] || {}, S = C.services.filter(function (s) { return s.id === st.service; })[0];
      h += '<section class="box"><h2>' + num() + ' Tus datos</h2><div class="sum"><div><span>Local</span><b>' + esc(L.name) + '</b></div><div><span>' + esc(C.proLabel) + '</span><b>' + esc(P.name) + '</b></div>' + (S ? '<div><span>Servicio</span><b>' + esc(S.name) + (S.price ? ' · ' + esc(S.price) : '') + '</b></div>' : '') + '<div><span>Cuándo</span><b>' + esc(fmtDate(st.date)) + ' · ' + st.time + '</b></div></div>' +
        '<div class="f"><label for="rn">Tu nombre</label><input id="rn" autocomplete="name" maxlength="60" value="' + esc(st.name) + '" data-f="name"></div><div class="f"><label for="rp">Tu celular</label><input id="rp" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="987654321" value="' + esc(st.phone) + '" data-f="phone"></div>' +
        '<div class="f"><label for="rt">Nota (opcional)</label><textarea id="rt" maxlength="160" data-f="note">' + esc(st.note) + '</textarea></div>' + (st.err ? '<p class="err" role="alert">' + esc(st.err) + '</p>' : '') +
        '<button class="go" data-a="send"' + (st.sending || D.preview && !D.ready ? ' disabled' : '') + '>' + (st.sending ? 'Enviando…' : wa() + ' Reservar por WhatsApp') + '</button></section>';
    }
    app.innerHTML = h + '</main><a class="back" href="/p/' + esc(B.slug) + '">← Volver a la tarjeta</a>'; window.scrollTo(0, y);
  }
  function wa() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z"/><path d="M9 8.5c.2 2.6 3.4 5.8 6 6l1.3-1.3-2-1-1 .7c-.8-.4-1.8-1.4-2.2-2.2l.7-1-1-2L9 8.5z" fill="currentColor" stroke="none"/></svg>'; }

  app.addEventListener('input', function (e) { var f = e.target.getAttribute && e.target.getAttribute('data-f'); if (f) st[f] = e.target.value; });
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), id = b.getAttribute('data-id'); st.err = '';
    if (a === 'local') { st.local = id; st.pro = st.service = st.date = st.time = ''; draw(); }
    else if (a === 'pro') { st.pro = id; st.service = st.date = st.time = ''; if (!C.services.length) { } draw(); }
    else if (a === 'service') { st.service = id; st.time = ''; draw(); if (st.date) draw(); }
    else if (a === 'date') { st.date = id; st.time = ''; fetchTaken(); }
    else if (a === 'time') { st.time = id; draw(); setTimeout(function () { var el = document.getElementById('rn'); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60); }
    else if (a === 'send') send();
  });
  function send() {
    if (st.sending) return; if (st.name.trim().length < 2) { st.err = 'Escribe tu nombre'; return draw(); } if (st.phone.replace(/\D/g, '').length < 7) { st.err = 'Escribe tu número de celular'; return draw(); }
    st.sending = true; st.err = ''; draw();
    fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: B.slug, local: st.local, pro: st.pro, service: st.service, date: st.date, time: st.time, name: st.name, phone: st.phone, note: st.note }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'No se pudo reservar'); return j; }); })
      .then(function (j) { st.done = j.wa; st.sending = false; draw(); window.location.href = j.wa; })
      .catch(function (er) { st.sending = false; st.err = er.message; if (/hora/i.test(er.message)) { st.time = ''; return fetchTaken(); } draw(); });
  }
  draw();
})();
