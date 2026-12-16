// Plantilla · Corporativa lavanda (logo, nombre grande, redes simples y filas con borde con botón de copiar enlace).
// Diseño de la tarjeta original de Comvenia Events; solo cambia el contenido.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./_icons'));
  else root.PROFILE_TPL = factory(root.PFX);
})(typeof self !== 'undefined' ? self : this, function (X) {
  var esc = X.esc, svg = X.svg;
  var meta = {
    id: 'lavanda-app', name: 'Corporativo · lavanda minimalista',
    desc: 'Logo, nombre grande, redes simples y filas con borde y botón para copiar el enlace. Para empresas y apps.',
    sections: ['links', 'text'],
    fontsHref: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;700&display=swap',
    themeColor: '#7c63f5', kinds: ['corporate'],
    form: {
      avatar: { label: 'Logo de la empresa', hint: 'Cuadrado o redondo. Se muestra circular, sin marco.' },
      name: 'Nombre de la empresa', role: false, tagline: false, bio: { label: 'Frase que describe a la empresa', max: 140 },
      cover: false, bg: false, chips: false, stats: false,
      quick: { label: 'Redes (iconos simples)', hint: 'Iconos sin fondo bajo la frase. Hasta 6.' },
      sections: ['links', 'text'], sectionNames: { links: 'Filas de enlaces', text: 'Texto' },
      palette: false, style: false, accent: { label: 'Color de marca', def: '#7c63f5' }, buttonTones: { brand: 'Fila normal' },
    },
  };
  var css = [
    ':root{--bg-top:#fff0f2;--bg-bottom:#ffffff;--brand:#7c63f5;--brand-soft:#a597f7;--font:"Montserrat","Segoe UI",system-ui,sans-serif;color-scheme:light}',
    '*{box-sizing:border-box}',
    'body{margin:0;min-height:100%;font-family:var(--font);color:var(--brand);background:#fff8f9;background-image:linear-gradient(180deg,var(--bg-top) 0%,var(--bg-bottom) 100%);background-repeat:no-repeat;background-size:100% 100%;padding-block:40px 24px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}',
    '.wrap{max-width:560px;margin:0 auto;display:flex;flex-direction:column;align-items:center}',
    '.logo{width:128px;height:128px;border-radius:50%;display:block;object-fit:cover;background:#fff}.logo.ph{display:grid;place-items:center;font-weight:700;font-size:2.4rem;border:2px solid var(--brand);background:transparent}',
    'h1{margin:28px 0 0;font-size:clamp(2.1rem,9vw,2.9rem);line-height:1.1;font-weight:700;letter-spacing:.01em;text-align:center;text-wrap:balance;overflow-wrap:anywhere}',
    '.tagline{margin:14px 0 0;font-size:.95rem;font-weight:300;letter-spacing:.04em;text-align:center;text-wrap:balance}',
    '.social{display:flex;flex-wrap:wrap;justify-content:center;gap:18px;margin:20px 0 0;padding:0;list-style:none}',
    '.social a{display:grid;place-items:center;width:28px;height:28px;color:var(--brand);border-radius:8px}.social svg{width:22px;height:22px}',
    '.links{width:100%;margin:28px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:16px}',
    '.row{display:flex;align-items:center;min-height:60px;border:1px solid var(--brand);border-radius:999px;transition:background-color .15s,box-shadow .15s}',
    '.row:hover{background:rgba(124,99,245,.06);box-shadow:0 4px 14px rgba(124,99,245,.14)}',
    '.row .go{flex:1;min-width:0;display:flex;align-items:center;align-self:stretch;padding-left:26px;color:inherit;text-decoration:none;border-radius:999px 0 0 999px}',
    '.row .ico{flex:none;width:42px;height:42px;display:grid;place-items:center}.row .ico svg{width:34px;height:34px}',
    '.row .txt{flex:1;min-width:0;text-align:center;font-size:.95rem;font-weight:400;padding:0 12px;overflow-wrap:anywhere}.row .txt small{display:block;font-size:.75rem;font-weight:300;opacity:.8}',
    '.more{flex:none;width:56px;align-self:stretch;display:grid;place-items:center;background:none;border:0;color:var(--brand-soft);cursor:pointer;border-radius:0 999px 999px 0}.more:hover{color:var(--brand)}.more svg{width:18px;height:18px}',
    '.note{margin:28px 0 0;text-align:center;font-weight:300;white-space:pre-line}.note b{display:block;font-weight:700;margin-bottom:4px}',
    '.foot{margin:24px 0 0;font-size:.8rem;text-align:center;font-weight:300}.foot a{color:var(--brand);font-weight:700}',
    'a:focus-visible,button:focus-visible{outline:3px solid var(--brand);outline-offset:2px}',
    '.toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translate(-50%,12px);background:var(--brand);color:#fff;font-size:.85rem;font-weight:500;padding:10px 18px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:50}.toast.show{opacity:1;transform:translate(-50%,0)}',
    '@media (max-width:420px){.row .go{padding-left:18px}.more{width:48px}}',
    '@media (prefers-reduced-motion:reduce){*{transition:none!important}}',
  ].join('\n');
  var DOTS = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>';
  var COPY = "var u=new URL(this.getAttribute('data-u'),location.href).href,t=document.getElementById('pf-toast'),k=function(){t.classList.add('show');setTimeout(function(){t.classList.remove('show')},1800)};navigator.clipboard?navigator.clipboard.writeText(u).then(k,k):k()";
  function row(it) {
    var h = X.href(it); if (!h) return '';
    return '<li class="row"><a class="go" href="' + esc(h) + '"' + X.ext(h) + (it.type === 'file' ? ' download' : '') + '><span class="ico">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</span><span class="txt">' + esc(it.title) + (it.subtitle ? '<small>' + esc(it.subtitle) + '</small>' : '') + '</span></a>' +
      '<button class="more" type="button" aria-label="Copiar enlace de ' + esc(it.title) + '" data-u="' + esc(h) + '" onclick="' + COPY + '">' + DOTS + '</button></li>';
  }
  function special(c, ic, t) { return c && c.url ? row({ type: 'link', url: c.url, icon: c.icon || ic, title: c.title || t, subtitle: c.subtitle || '' }) : ''; }
  function section(s) {
    if (s.type === 'links') { var r = (s.items || []).map(row).join(''); return (s.label ? '<p class="note"><b>' + esc(s.label) + '</b></p>' : '') + (r ? '<ul class="links">' + r + '</ul>' : ''); }
    if (s.type === 'text' || s.type === 'highlight') return s.title || s.text ? '<div class="note">' + (s.title ? '<b>' + esc(s.title) + '</b>' : '') + esc(s.text || '') + '</div>' : '';
    return '';
  }
  function render(d) {
    d = d || {}; var acc = X.hex(d.accent, '');
    var q = (d.quick || []).map(function (it) { var h = X.href(it); return h ? '<li><a href="' + esc(h) + '"' + X.ext(h) + ' aria-label="' + esc(it.title || it.icon) + '">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</a></li>' : ''; }).join('');
    var top = special(d.carta, 'menu', 'Carta') + special(d.catalogo, 'menu', 'Catálogo') + special(d.reservas, 'calendar', 'Reservar');
    return (acc ? '<style>:root{--brand:' + acc + ';--brand-soft:' + acc + 'b3;--bg-top:color-mix(in srgb,' + acc + ' 9%,#fff)}</style>' : '') + '<main class="wrap">' +
      (d.avatar ? '<img class="logo" alt="Logo de ' + esc(d.name) + '" width="128" height="128" src="' + esc(d.avatar) + '">' : '<div class="logo ph" aria-hidden="true">' + esc(X.initials(d.name)) + '</div>') +
      '<h1>' + esc(d.name) + '</h1>' + (d.bio ? '<p class="tagline">' + esc(d.bio) + '</p>' : '') + (q ? '<ul class="social" aria-label="Redes sociales">' + q + '</ul>' : '') +
      (top ? '<ul class="links">' + top + '</ul>' : '') + (d.sections || []).map(section).join('') + X.footer(d.footer, 'foot') + '</main><div class="toast" id="pf-toast" role="status" aria-live="polite">Enlace copiado</div>';
  }
  function defaults() {
    return {
      name: 'Nombre de la empresa', role: '', tagline: '', bio: 'Describe en una frase a qué se dedica tu empresa.', avatar: '', cover: '', coverAlt: '', bg: '', chips: [], stats: [],
      quick: [{ type: 'link', icon: 'instagram', title: 'Instagram', url: '' }, { type: 'link', icon: 'tiktok', title: 'TikTok', url: '' }, { type: 'link', icon: 'facebook', title: 'Facebook', url: '' }, { type: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', phone: '', msg: 'Hola, quiero más información.' }],
      sections: [{ id: 's1', type: 'links', label: '', items: [
        { type: 'link', icon: 'download', title: '¿Tienes Android?', subtitle: '', url: '', tone: 'brand' },
        { type: 'link', icon: 'download', title: '¿Tienes iPhone?', subtitle: '', url: '', tone: 'brand' },
        { type: 'whatsapp', icon: 'whatsapp', title: 'Escríbenos al WhatsApp', subtitle: '', phone: '', msg: 'Hola, quiero más información.', tone: 'brand' },
        { type: 'link', icon: 'instagram', title: 'Instagram', subtitle: '', url: '', tone: 'brand' },
        { type: 'link', icon: 'web', title: 'tusitio.com', subtitle: '', url: '', tone: 'brand' } ] }],
      footer: { text: '', linkText: '', linkUrl: '' },
    };
  }
  var presets = { demo: function () { var d = defaults(); d.name = 'Nombre de la Empresa'; return d; } };
  return { meta: meta, css: css, render: render, defaults: defaults, presets: presets, icons: Object.keys(X.ICON).concat(['text']) };
});
