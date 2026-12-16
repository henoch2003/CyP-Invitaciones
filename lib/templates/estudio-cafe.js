// Plantilla · Estudio oscuro (café y dorado): foto con aro dorado, etiquetas, botón principal verde y enlaces con icono de color.
// Diseño de la tarjeta original de Diego Bustamante; solo cambia el contenido.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./_icons'));
  else root.PROFILE_TPL = factory(root.PFX);
})(typeof self !== 'undefined' ? self : this, function (X) {
  var esc = X.esc, svg = X.svg;
  var meta = {
    id: 'estudio-cafe', name: 'Estudio · café y dorado',
    desc: 'Foto con aro dorado, etiquetas de especialidad, botón principal de WhatsApp y enlaces con iconos de color.',
    sections: ['links', 'text'],
    fontsHref: 'https://fonts.googleapis.com/css2?family=Marcellus&family=Instrument+Sans:wght@400;500;600&display=swap',
    themeColor: '#0d0907', kinds: ['professional'],
    form: {
      avatar: { label: 'Foto de perfil', hint: 'Cuadrada. Se muestra en círculo con aro dorado.' },
      name: 'Nombre', role: false, tagline: { label: 'Línea superior (especialidad)', ph: 'Micropigmentación capilar' },
      bio: 'Descripción corta', cover: { label: 'Logo pequeño sobre la foto (opcional)', hint: 'Cuadrado. Aparece como insignia en la esquina de tu foto.', shape: 'round' }, bg: false,
      chips: { label: 'Etiquetas (servicios o temas)', hint: 'Cápsulas bajo tu descripción. Hasta 8.' }, stats: false, quick: false,
      sections: ['links', 'text'], sectionNames: { links: 'Grupo de enlaces', text: 'Texto' },
      palette: false, style: false, accent: { label: 'Color dorado de detalles', def: '#d9b27c' }, buttonTones: { brand: 'Enlace normal', gold: 'Botón principal (verde, grande)' },
    },
  };
  var css = [
    ':root{--ink:#0b0b0c;--bone:#f3f1ed;--mute:#a3a29f;--wa:#25d366;--gold:#d9b27c;--fb:#1877f2;--display:"Marcellus","Optima","Palatino Linotype",Georgia,serif;--body:"Instrument Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color-scheme:dark}',
    '*{box-sizing:border-box}',
    'body{margin:0;background-color:var(--ink);background-image:radial-gradient(90% 38% at 50% 0%,rgba(217,178,124,.22) 0%,rgba(217,178,124,0) 70%),radial-gradient(70% 45% at 100% 55%,rgba(120,62,28,.28) 0%,rgba(120,62,28,0) 70%),radial-gradient(70% 40% at 0% 85%,rgba(90,48,22,.30) 0%,rgba(90,48,22,0) 70%),linear-gradient(180deg,#1a110c 0%,#0d0907 55%,#090605 100%);background-repeat:no-repeat;background-attachment:fixed;color:var(--bone);font-family:var(--body);font-size:16px;line-height:1.5;padding-block:40px 32px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));min-height:100%}',
    '.wrap{max-width:440px;margin:0 auto;display:flex;flex-direction:column;gap:28px}',
    'header{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px}',
    '.avatar{position:relative;width:132px;height:132px;border-radius:50%;padding:4px;background:linear-gradient(145deg,#f3d9ae 0%,#b98a4e 45%,#6b4522 100%);box-shadow:0 0 0 6px rgba(217,178,124,.12),0 22px 46px rgba(0,0,0,.6)}',
    '.avatar .ph{width:100%;height:100%;display:block;border-radius:50%;border:3px solid #120b07;background:#120b07;object-fit:cover}',
    '.avatar .ph.ini{display:grid;place-items:center;font-family:var(--display);font-size:2.6rem;color:var(--gold)}',
    '.badge{position:absolute;right:-2px;bottom:2px;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #120b07,0 6px 14px rgba(0,0,0,.5);overflow:hidden}.badge img{width:100%;height:100%;display:block;object-fit:cover}',
    '.eyebrow{margin:0;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}',
    'h1{margin:0;font-family:var(--display);font-weight:400;font-size:38px;line-height:1.1;letter-spacing:.01em;text-wrap:balance}',
    '.bio{margin:0;max-width:34ch;color:#cfcdc9;font-size:15px;text-wrap:pretty}',
    '.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:2px 0 0;padding:0;list-style:none}',
    '.chips li{border:1px solid rgba(217,178,124,.35);background:rgba(217,178,124,.07);border-radius:999px;padding:4px 12px;font-size:12.5px;color:#e6cfae}',
    'nav{display:flex;flex-direction:column;gap:12px}',
    '.link{display:flex;align-items:center;gap:14px;min-height:64px;padding:10px 16px 10px 12px;background:rgba(28,20,15,.72);border:1px solid rgba(217,178,124,.16);border-radius:18px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:var(--bone);text-decoration:none;transition:transform .15s ease,background .15s ease,border-color .15s ease}',
    '.link:hover{background:rgba(40,29,21,.85);border-color:rgba(217,178,124,.4);transform:translateY(-1px)}',
    '.link:focus-visible{outline:2px solid var(--bone);outline-offset:3px}',
    '.ico{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#232326;color:#fff}.ico svg{width:22px;height:22px;display:block}',
    '.ico.ig{background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285aeb 90%)}.ico.tt{background:#000;box-shadow:inset 0 0 0 1px #2e2e2e}.ico.fb{background:var(--fb)}.ico.wa{background:var(--wa)}.ico.li{background:#0A66C2}.ico.ml{background:#c2410c}',
    '.txt{min-width:0;flex:1;display:flex;flex-direction:column}.txt b{font-weight:600;font-size:15.5px;line-height:1.25}.txt small{color:var(--mute);font-size:13px;line-height:1.3;overflow-wrap:anywhere}',
    '.go{flex:none;width:18px;height:18px;color:var(--mute)}',
    '.link.primary{background:linear-gradient(135deg,#22a05a 0%,#178048 100%);border-color:rgba(255,255,255,.2);color:#fff;min-height:72px;box-shadow:0 10px 26px rgba(37,211,102,.12)}',
    '.link.primary:hover{background:linear-gradient(135deg,#27ad62 0%,#1a8a4e 100%);border-color:rgba(255,255,255,.32)}.link.primary .ico{background:rgba(255,255,255,.12);color:#f3f1ed}.link.primary .txt small{color:rgba(243,241,237,.78)}.link.primary .go{color:#fff}',
    '.sep{display:flex;align-items:center;gap:12px;margin:6px 0 0;color:var(--gold);font-size:12px;letter-spacing:.22em;text-transform:uppercase}.sep::before,.sep::after{content:"";flex:1;height:1px;background:rgba(217,178,124,.25)}',
    '.note{text-align:center;color:#cfcdc9;font-size:15px}.note h2{margin:0 0 6px;font-family:var(--display);font-weight:400;font-size:22px;color:var(--bone)}.note p{margin:0;white-space:pre-line}',
    'footer{text-align:center;color:var(--mute);font-size:12.5px}footer a{color:var(--gold);text-decoration:none;font-weight:600}',
    '@media (prefers-reduced-motion:reduce){.link{transition:none}.link:hover{transform:none}}',
  ].join('\n');
  var BR = { instagram: 'ig', tiktok: 'tt', facebook: 'fb', whatsapp: 'wa', linkedin: 'li', mail: 'ml' };
  var OUT = '<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  function link(it) {
    var h = X.href(it); if (!h) return '';
    var prim = it.tone === 'gold', br = it.tone === 'plain' ? '' : BR[it.icon] || '';
    return '<a class="link' + (prim ? ' primary' : '') + '" href="' + esc(h) + '"' + X.ext(h) + (it.type === 'file' ? ' download' : '') + '><span class="ico ' + (prim ? 'wa' : br) + '">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</span><span class="txt"><b>' + esc(it.title) + '</b>' + (it.subtitle ? '<small>' + esc(it.subtitle) + '</small>' : '') + '</span>' + OUT + '</a>';
  }
  function special(c, ic, t) { return c && c.url ? link({ type: 'link', url: c.url, icon: c.icon || ic, title: c.title || t, subtitle: c.subtitle || '', tone: 'gold' }) : ''; }
  function section(s) {
    if (s.type === 'links') { var b = (s.items || []).map(link).join(''); return (s.label ? '<p class="sep">' + esc(s.label) + '</p>' : '') + (b ? '<nav>' + b + '</nav>' : ''); }
    if (s.type === 'text' || s.type === 'highlight') return '<div class="note">' + (s.title ? '<h2>' + esc(s.title) + '</h2>' : '') + (s.text ? '<p>' + esc(s.text) + '</p>' : '') + '</div>';
    return '';
  }
  function render(d) {
    d = d || {};
    var acc = X.hex(d.accent, ''), chips = (d.chips || []).filter(Boolean);
    return (acc ? '<style>:root{--gold:' + acc + '}</style>' : '') + '<div class="wrap"><header><div class="avatar">' +
      (d.avatar ? '<img class="ph" src="' + esc(d.avatar) + '" alt="' + esc(d.name) + '">' : '<div class="ph ini" aria-hidden="true">' + esc(X.initials(d.name)) + '</div>') +
      (d.cover ? '<div class="badge"><img src="' + esc(d.cover) + '" alt="' + esc(d.coverAlt || '') + '"></div>' : '') + '</div>' +
      (d.tagline ? '<p class="eyebrow">' + esc(d.tagline) + '</p>' : '') + '<h1>' + esc(d.name) + '</h1>' + (d.bio ? '<p class="bio">' + esc(d.bio) + '</p>' : '') +
      (chips.length ? '<ul class="chips">' + chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') + '</header>' +
      (special(d.carta, 'menu', 'Carta') + special(d.catalogo, 'menu', 'Catálogo') + special(d.reservas, 'calendar', 'Reservar') ? '<nav>' + special(d.carta, 'menu', 'Carta') + special(d.catalogo, 'menu', 'Catálogo') + special(d.reservas, 'calendar', 'Reservar') + '</nav>' : '') + (d.sections || []).map(section).join('') + (X.footer(d.footer, 'foot') ? '<footer>' + X.footer(d.footer, 'foot').replace(/^<p class="foot">|<\/p>$/g, '') + '</footer>' : '') + '</div>';
  }
  function defaults() {
    return {
      name: 'Tu nombre', role: '', tagline: 'Tu especialidad', bio: 'Cuenta en una o dos frases qué haces y qué resultado obtienen tus clientes.',
      avatar: '', cover: '', coverAlt: '', bg: '', chips: ['Servicio 1', 'Servicio 2', 'Servicio 3'], stats: [], quick: [],
      sections: [
        { id: 's1', type: 'links', label: '', items: [{ type: 'whatsapp', icon: 'whatsapp', title: 'Agenda tu cita', subtitle: 'Escríbeme por WhatsApp', phone: '', msg: 'Hola, vi tu perfil y quiero información.', tone: 'gold' }] },
        { id: 's2', type: 'links', label: 'Mi trabajo', items: [
          { type: 'link', icon: 'instagram', title: 'Instagram', subtitle: '@tuusuario · antes y después', url: '', tone: 'brand' },
          { type: 'link', icon: 'tiktok', title: 'TikTok', subtitle: '@tuusuario · procesos en video', url: '', tone: 'brand' },
          { type: 'link', icon: 'facebook', title: 'Facebook', subtitle: 'Síguenos', url: '', tone: 'brand' },
          { type: 'link', icon: 'web', title: 'Página web', subtitle: 'tusitio.com', url: '', tone: 'plain' } ] },
      ],
      footer: { text: '', linkText: '', linkUrl: '' },
    };
  }
  var presets = { demo: function () { var d = defaults(); d.name = 'Tu Nombre'; d.tagline = 'Tu especialidad'; d.bio = 'Cuenta en una o dos frases qué haces y qué resultado obtienen tus clientes.'; d.chips = ['Servicio 1', 'Servicio 2', 'Servicio 3', 'Servicio 4']; d.sections[0].items[0].title = 'Agenda tu evaluación'; return d; } };
  return { meta: meta, css: css, render: render, defaults: defaults, presets: presets, icons: Object.keys(X.ICON).concat(['text']) };
});
