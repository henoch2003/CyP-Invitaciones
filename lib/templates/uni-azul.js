// Plantilla · Perfil institucional azul (portada ancha, foto con aro rojo, accesos de color, estadísticas, trayectoria y evento).
// Diseño de la tarjeta original de Christoffer Antara; solo cambia el contenido.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./_icons'));
  else root.PROFILE_TPL = factory(root.PFX);
})(typeof self !== 'undefined' ? self : this, function (X) {
  var esc = X.esc, svg = X.svg;
  var meta = {
    id: 'uni-azul', name: 'Institucional · azul y rojo',
    desc: 'Portada ancha, foto con aro rojo, accesos de color, cifras, trayectoria y bloque de evento.',
    sections: ['links', 'timeline', 'highlight', 'text'],
    fontsHref: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Instrument+Sans:wght@400;500;600&display=swap',
    themeColor: '#1D4E89', kinds: ['professional'],
    form: {
      avatar: { label: 'Foto de perfil', hint: 'Cuadrada, con tu cara en la parte alta.' },
      name: 'Nombre completo', role: { label: 'Cargo principal', ph: 'Presidente de …' }, tagline: { label: 'Carrera o institución', ph: 'Ingeniería de Minas · UNI' },
      bio: 'Descripción corta', cover: { label: 'Portada ancha (banner)', hint: 'Formato 4:1. Puede llevar tu nombre y logos.' }, bg: false, chips: false,
      stats: { label: 'Cifras destacadas', hint: 'Hasta 3 números grandes bajo tu perfil.', max: 3 },
      quick: { label: 'Accesos rápidos', hint: 'Los círculos de color bajo tu descripción (máx. 5 se ven mejor).' },
      sections: ['links', 'timeline', 'highlight', 'text'], sectionNames: { links: 'Contacto / enlaces', timeline: 'Trayectoria', highlight: 'Evento o proyecto destacado' },
      palette: false, style: false, accent: { label: 'Color de acento (rojo por defecto)', def: '#a81f31' }, buttonTones: false,
    },
  };
  var css = [
    ':root{--navy:#1D4E89;--navy-deep:#123763;--red:#A81F31;--steel:#6FA3D6;--paper:#E3EBF1;--card:#FFFFFF;--text:#14294A;--muted:#4D6283;--line:rgba(29,78,137,.14);--font-display:"Montserrat","Segoe UI",system-ui,sans-serif;--font-body:"Instrument Sans","Segoe UI",system-ui,sans-serif}',
    '*{box-sizing:border-box}html,body{min-height:100%}',
    'body{margin:0;color:var(--text);background:var(--paper);font-family:var(--font-body);font-size:16px;line-height:1.5;padding-block:18px 36px;padding-left:max(14px,env(safe-area-inset-left,0px));padding-right:max(14px,env(safe-area-inset-right,0px))}',
    '.bg{position:fixed;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(160deg,#2B66AD 0%,#1D4E89 45%,#123763 100%)}',
    '.bg::before{content:"";position:absolute;left:-30%;bottom:-12%;width:90%;height:45%;background:#0C2A52;transform:skewY(-24deg);transform-origin:left bottom;opacity:.55}',
    '.bg::after{content:"";position:absolute;right:-25%;top:-8%;width:70%;height:30%;background:#fff;opacity:.07;transform:skewY(-24deg)}',
    '.card{width:100%;max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:14px}',
    '.hero{border-radius:20px;overflow:hidden;background:var(--card);box-shadow:0 12px 32px rgba(5,18,42,.38)}',
    '.cover{display:block;width:100%;aspect-ratio:4/1;background:linear-gradient(120deg,var(--paper),#c9d8e8) center/cover no-repeat}',
    '.id{padding:0 20px 22px;margin-top:-38px;position:relative;text-align:left}',
    '.avatar{width:112px;height:112px;border-radius:50%;object-fit:cover;object-position:center 22%;display:block;margin:0 0 14px;border:4px solid #fff;background:var(--navy);box-shadow:0 0 0 3px var(--red),0 10px 24px rgba(22,35,59,.35)}',
    '.avatar.ph{display:grid;place-items:center;color:#fff;font-family:var(--font-display);font-weight:800;font-size:2.2rem}',
    'h1{margin:0;font-family:var(--font-display);font-weight:800;font-size:1.4rem;line-height:1.18;letter-spacing:-.01em;color:var(--navy);text-wrap:balance}',
    '.role{margin:8px 0 0;color:var(--red);font-weight:600;font-size:.93rem;text-wrap:balance}',
    '.uni{margin:4px 0 0;color:var(--muted);font-size:.8rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase}',
    '.bio{margin:12px 0 0;color:var(--muted);font-size:.94rem;max-width:40ch;text-wrap:pretty}',
    'a:focus-visible,button:focus-visible{outline:2px solid var(--red);outline-offset:3px}',
    '.stats{display:grid;grid-template-columns:repeat(var(--n,3),1fr);border-top:1px solid var(--line);background:#F5F8FB}',
    '.stats div{padding:12px 6px;text-align:center}.stats div+div{border-left:1px solid var(--line)}',
    '.stats b{display:block;font-family:var(--font-display);font-weight:800;font-size:1.35rem;color:var(--navy);line-height:1.1}',
    '.stats span{font-size:.72rem;color:var(--muted);font-weight:600;line-height:1.2;display:block;margin-top:3px}',
    '.quick{display:flex;justify-content:space-between;gap:4px;margin-top:18px;align-items:flex-start}',
    '.quick a.q{flex:1 1 0;min-width:0;max-width:78px;display:flex;flex-direction:column;align-items:center;gap:7px;padding:2px 0 4px;text-decoration:none;color:var(--navy)}',
    '.q .dot{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#fff;box-shadow:0 6px 14px rgba(22,35,59,.22);transition:transform .15s}',
    '.q:hover .dot{transform:translateY(-2px)}.q .dot svg{width:23px;height:23px;display:block}',
    '.q .cap{font-size:.72rem;font-weight:600;line-height:1.2;text-align:center;text-wrap:balance;overflow-wrap:anywhere}',
    '.panel{background:var(--card);border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 8px 24px rgba(5,18,42,.28)}',
    '.label{margin:0 0 4px;font-family:var(--font-display);font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--navy);display:flex;align-items:center;gap:10px}',
    '.label::before{content:"";width:4px;height:16px;border-radius:2px;background:var(--red)}',
    '.btn{display:flex;align-items:center;gap:14px;min-width:0;padding:12px 14px;border-radius:14px;text-decoration:none;color:var(--navy);background:#F1F5F9;border:1px solid var(--line);font-weight:600;font-size:.97rem;width:100%;text-align:left;font-family:inherit;transition:transform .12s,background .15s,box-shadow .15s}',
    '.btn:hover{background:#fff;transform:translateY(-1px);box-shadow:0 6px 14px rgba(22,35,59,.12)}',
    '.btn .ico{width:38px;height:38px;border-radius:11px;background:var(--navy);color:#fff;display:grid;place-items:center;flex:none}.btn .ico svg{width:20px;height:20px;display:block}',
    '.btn .txt{min-width:0;display:flex;flex-direction:column;line-height:1.25}.btn .txt small{font-weight:500;font-size:.78rem;color:var(--muted);overflow-wrap:anywhere}',
    '.btn .go{margin-left:auto;flex:none;width:18px;height:18px;color:var(--muted)}',
    '.btn.wa .ico{background:#1F9D57}',
    '.btn.primary{background:var(--navy);color:#fff;border-color:var(--navy)}.btn.primary:hover{background:var(--navy-deep)}.btn.primary .ico{background:var(--red)}.btn.primary .txt small{color:#D3E2F5}',
    '.timeline{list-style:none;margin:2px 0 4px;padding:0 0 0 4px;position:relative;display:flex;flex-direction:column;gap:14px}',
    '.timeline::before{content:"";position:absolute;left:10px;top:8px;bottom:8px;width:2px;background:linear-gradient(var(--red),var(--steel));border-radius:2px}',
    '.timeline li{position:relative;padding-left:30px}.timeline li::before{content:"";position:absolute;left:3px;top:5px;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--red)}',
    '.timeline li:nth-child(2n)::before{border-color:var(--navy)}.timeline li:nth-child(3n)::before{border-color:var(--steel)}',
    '.timeline b{display:block;font-family:var(--font-display);font-weight:700;font-size:.95rem;color:var(--navy);line-height:1.25}.timeline span{font-size:.86rem;color:var(--muted)}',
    '.event{background:linear-gradient(155deg,#1A4682 0%,#0F2F5A 100%);color:#fff;position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.16)}',
    '.event::after{content:"";position:absolute;right:-60px;top:-60px;width:180px;height:180px;border-radius:50%;border:22px solid rgba(95,140,168,.22)}.event>*{position:relative;z-index:1}',
    '.event .label{color:#fff}.event h2{margin:0;font-family:var(--font-display);font-weight:700;font-size:1.15rem;line-height:1.25;text-wrap:balance}',
    '.event p{margin:0;color:#D3E2F5;font-size:.93rem;text-wrap:pretty;white-space:pre-line}',
    '.dates{display:grid;gap:8px;margin:4px 0 2px}.dates div{display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.08);border-left:3px solid var(--red)}',
    '.dates b{font-family:var(--font-display);font-weight:700;font-size:1.02rem;color:#fff;line-height:1.2}.dates span{font-size:.86rem;color:#D3E2F5}',
    '.btn.red{background:var(--red);color:#fff;border-color:var(--red)}.btn.red:hover{background:var(--red);filter:brightness(1.12)}.btn.red .ico{background:rgba(255,255,255,.18)}.btn.red .txt small{color:#F4D5DA}',
    '.foot{text-align:center;font-size:.78rem;color:#DCE8F6;font-weight:600;padding-top:4px;margin:0}.foot a{color:#fff}',
    '.txtp h2{margin:0;font-family:var(--font-display);font-weight:700;font-size:1.1rem;color:var(--navy)}.txtp p{margin:0;color:var(--muted);font-size:.94rem;white-space:pre-line}',
    '@media (prefers-reduced-motion:reduce){.btn,.q .dot{transition:none}.btn:hover,.q:hover .dot{transform:none}}',
  ].join('\n');

  function theme(d) { var a = X.hex(d.accent, ''); return a ? '<style>:root{--red:' + a + '}</style>' : ''; }
  function quick(it) {
    var h = X.href(it); if (!h) return '';
    var c = it.color || X.COLOR[it.icon] || '#1D4E89';
    var inner = it.icon === 'text' ? '<b style="font-family:var(--font-display)">' + esc(it.mono || (it.title || '?').charAt(0).toUpperCase()) + '</b>' : svg(it.icon);
    return '<a class="q" href="' + esc(h) + '"' + X.ext(h) + ' style="--c:' + esc(c) + '" aria-label="' + esc(it.title || it.icon) + '"><span class="dot">' + inner + '</span><span class="cap">' + esc(it.title) + '</span></a>';
  }
  function button(it, cls) {
    var h = X.href(it); if (!h) return '';
    var c = cls || (it.tone === 'gold' ? 'red' : it.icon === 'whatsapp' && it.tone !== 'plain' ? 'wa' : it.tone === 'primary' ? 'primary' : '');
    return '<a class="btn' + (c ? ' ' + c : '') + '" href="' + esc(h) + '"' + X.ext(h) + (it.type === 'file' ? ' download' : '') + '><span class="ico">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</span><span class="txt">' + esc(it.title) + (it.subtitle ? '<small>' + esc(it.subtitle) + '</small>' : '') + '</span>' + (c === 'red' ? '' : X.GO) + '</a>';
  }
  function special(c, ic, t, cls) { return c && c.url ? '<section class="panel">' + button({ type: 'link', url: c.url, icon: c.icon || ic, title: c.title || t, subtitle: c.subtitle || '' }, cls) + '</section>' : ''; }
  function section(s, i) {
    var lab = s.label ? '<p class="label">' + esc(s.label) + '</p>' : '';
    if (s.type === 'links') { var b = (s.items || []).map(function (it, j) { return button(it, ''); }).join(''); return b || lab ? '<section class="panel">' + lab + b + '</section>' : ''; }
    if (s.type === 'timeline') {
      var li = (s.rows || []).map(function (r) { return '<li><b>' + esc(r.big) + '</b><span>' + esc(r.text) + '</span></li>'; }).join('');
      return '<section class="panel">' + lab + (li ? '<ul class="timeline">' + li + '</ul>' : '') + (s.button ? button(s.button, '') : '') + '</section>';
    }
    if (s.type === 'highlight') {
      var rows = (s.rows || []).map(function (r) { return '<div><b>' + esc(r.big) + '</b><span>' + esc(r.text) + '</span></div>'; }).join('');
      return '<section class="panel event">' + lab + (s.title ? '<h2>' + esc(s.title) + '</h2>' : '') + (s.text ? '<p>' + esc(s.text) + '</p>' : '') + (rows ? '<div class="dates">' + rows + '</div>' : '') + (s.button ? button(s.button, 'red') : '') + '</section>';
    }
    if (s.type === 'text') return '<section class="panel txtp">' + lab + (s.title ? '<h2>' + esc(s.title) + '</h2>' : '') + (s.text ? '<p>' + esc(s.text) + '</p>' : '') + '</section>';
    return '';
  }
  function render(d) {
    d = d || {};
    var st = (d.stats || []).filter(function (x) { return x.big || x.text; });
    var q = (d.quick || []).map(quick).join('');
    return theme(d) + '<div class="bg" aria-hidden="true"></div><main class="card"><header class="hero">' +
      '<div class="cover" role="img" aria-label="' + esc(d.coverAlt || '') + '"' + (d.cover ? ' style="background-image:' + X.cssUrl(d.cover) + '"' : '') + '></div><div class="id">' +
      (d.avatar ? '<img class="avatar" src="' + esc(d.avatar) + '" alt="' + esc(d.name) + '">' : '<div class="avatar ph" aria-hidden="true">' + esc(X.initials(d.name)) + '</div>') +
      '<h1>' + esc(d.name) + '</h1>' + (d.role ? '<p class="role">' + esc(d.role) + '</p>' : '') + (d.tagline ? '<p class="uni">' + esc(d.tagline) + '</p>' : '') + (d.bio ? '<p class="bio">' + esc(d.bio) + '</p>' : '') +
      (q ? '<nav class="quick" aria-label="Accesos rápidos">' + q + '</nav>' : '') + '</div>' +
      (st.length ? '<div class="stats" style="--n:' + st.length + '">' + st.map(function (x) { return '<div><b>' + esc(x.big) + '</b><span>' + esc(x.text) + '</span></div>'; }).join('') + '</div>' : '') +
      '</header>' + special(d.carta, 'menu', 'Carta', 'primary') + special(d.catalogo, 'menu', 'Catálogo', d.carta ? '' : 'primary') + special(d.reservas, 'calendar', 'Reservar', d.carta || d.catalogo ? '' : 'primary') + (d.sections || []).map(section).join('') + X.footer(d.footer) + '</main>';
  }
  function defaults() {
    return {
      name: 'Tu nombre completo', role: 'Tu cargo principal', tagline: 'Tu carrera o institución', bio: 'Cuenta en una o dos frases a qué te dedicas y qué valor aportas.',
      avatar: '', cover: '', coverAlt: '', bg: '',
      stats: [{ big: '0', text: 'dato destacado' }, { big: '0', text: 'dato destacado' }, { big: '0', text: 'dato destacado' }],
      quick: [{ type: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', phone: '', msg: 'Hola, te escribo desde tu perfil digital.' }, { type: 'email', icon: 'mail', title: 'Correo', email: '' }, { type: 'link', icon: 'linkedin', title: 'LinkedIn', url: '' }, { type: 'link', icon: 'instagram', title: 'Instagram', url: '' }],
      sections: [
        { id: 's1', type: 'links', label: 'Contacto', items: [
          { type: 'whatsapp', icon: 'whatsapp', title: 'Escríbeme por WhatsApp', subtitle: 'Consultas, alianzas y proyectos', phone: '', msg: 'Hola, te escribo desde tu perfil digital.', tone: 'brand' },
          { type: 'email', icon: 'mail', title: 'Correo', subtitle: 'tu@correo.com', email: '', tone: 'plain' } ] },
        { id: 's2', type: 'timeline', label: 'Trayectoria', rows: [{ big: 'Cargo · Organización', text: 'Descripción breve, desde 2026' }, { big: 'Otro cargo · Organización', text: 'Descripción breve' }], button: null },
      ],
      footer: { text: '', linkText: '', linkUrl: '' },
    };
  }
  var presets = {
    demo: function () {
      var d = defaults();
      d.name = 'Nombre y Apellidos'; d.role = 'Presidente de tu organización'; d.tagline = 'Tu carrera · Tu universidad';
      d.bio = 'Presenta en dos frases tu especialidad, tus proyectos y el liderazgo que ejerces.';
      d.stats = [{ big: '58', text: 'miembros activos' }, { big: '7', text: 'coordinadores' }, { big: '2', text: 'ponencias en 2026' }];
      d.quick = [{ type: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', phone: '', msg: 'Hola, te escribo desde tu perfil digital.' }, { type: 'email', icon: 'mail', title: 'Correo', email: '' }, { type: 'link', icon: 'linkedin', title: 'LinkedIn', url: '' }, { type: 'link', icon: 'instagram', title: 'Instagram', url: '' }, { type: 'link', icon: 'web', title: 'Portafolio', url: '', color: '#a81f31' }];
      d.sections = [
        d.sections[0],
        { id: 's2', type: 'timeline', label: 'Trayectoria', rows: [{ big: 'Presidente · Tu organización', text: 'Capítulo estudiantil, desde marzo 2026' }, { big: 'Coordinador · Otro proyecto', text: 'Encuentro internacional 2026–2027' }, { big: 'Ponente · Congreso 2026', text: 'Premio o reconocimiento obtenido' }], button: { type: 'link', icon: 'web', title: 'Ver portafolio', subtitle: 'Proyectos y trabajos', url: '', tone: 'brand' } },
        { id: 's3', type: 'highlight', label: 'Evento 2026 – 2027', title: 'Nombre de tu evento o proyecto destacado', text: 'Describe en una frase de qué trata y a quién va dirigido.', rows: [{ big: '27 nov · 18 dic', text: 'Próximas actividades' }, { big: '18–19 mar 2027', text: 'Feria en tu ciudad' }], button: { type: 'file', icon: 'download', title: 'Más información del evento', subtitle: 'Ver folleto en PDF', file: '', tone: 'gold' } },
      ];
      return d;
    },
  };
  return { meta: meta, css: css, render: render, defaults: defaults, presets: presets, icons: Object.keys(X.ICON).concat(['text']) };
});
