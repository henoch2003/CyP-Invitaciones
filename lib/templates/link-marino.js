// Plantilla · Link comercial (fondo borroso, logo redondo, iconos blancos y botones tipo píldora).
// Diseño de la tarjeta original de Cevichería Bebe Cangrejo; solo cambia el contenido.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./_icons'));
  else root.PROFILE_TPL = factory(root.PFX);
})(typeof self !== 'undefined' ? self : this, function (X) {
  var esc = X.esc, svg = X.svg;
  var meta = {
    id: 'link-marino', name: 'Comercial · link con fondo borroso',
    desc: 'Logo redondo, fondo borroso con tu foto, iconos de redes y botones tipo píldora. Ideal para negocios.',
    sections: ['links', 'text'],
    fontsHref: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@500;700&display=swap',
    themeColor: '#0b2f3f', kinds: ['commercial'],
    form: {
      avatar: { label: 'Logo del negocio', hint: 'Cuadrado, con el logo centrado. Se muestra en círculo.' },
      name: 'Nombre del negocio', role: false, tagline: false, bio: { label: 'Frase corta', max: 140 }, cover: false,
      bg: { label: 'Foto de fondo (se ve borrosa)', hint: 'Una foto de tu local o de tus platos.' }, chips: false, stats: false,
      quick: { label: 'Iconos redondos', hint: 'Redes y reseñas bajo tu frase. Hasta 6.' },
      sections: ['links', 'text'], sectionNames: { links: 'Lista de botones', text: 'Texto' },
      palette: false, style: false, accent: { label: 'Color principal del fondo', def: '#0b2f3f' }, buttonTones: { brand: 'Botón blanco', gold: 'Botón destacado con borde de colores' },
    },
  };
  var css = [
    ':root{--ink:#0b2f3f;--accent:#e8452c;--text:#fff;--btn:#fff;--btntext:#0b2f3f;--shade:rgba(5,35,48,.55)}',
    '*{box-sizing:border-box}',
    'body{margin:0;min-height:100vh;background:var(--ink);color:var(--text);font-family:"Nunito",system-ui,sans-serif;overflow-x:hidden}',
    '.bg{position:fixed;inset:-40px;background-color:var(--ink);background-position:center;background-size:cover;background-repeat:no-repeat;background-image:var(--bg-img,linear-gradient(160deg,#0e7c93,var(--ink)));filter:blur(18px) saturate(1.15);transform:scale(1.1);z-index:-2}',
    '.shade{position:fixed;inset:0;background:linear-gradient(180deg,rgba(5,35,48,.25),var(--shade));z-index:-1}',
    'main{position:relative;width:100%;max-width:440px;margin:0 auto;padding:56px 22px 40px;display:flex;flex-direction:column;align-items:center;text-align:center}',
    '.logo{width:132px;height:132px;border-radius:50%;object-fit:cover;border:4px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.35);background:#fff}',
    '.logo.ph{display:grid;place-items:center;color:var(--ink);font-family:"Fredoka",system-ui,sans-serif;font-weight:600;font-size:2.6rem}',
    'h1{font-family:"Fredoka",system-ui,sans-serif;font-weight:600;font-size:30px;line-height:1.1;margin:18px 0 6px;text-shadow:0 2px 10px rgba(0,0,0,.35)}',
    '.desc{margin:0 0 20px;font-size:15px;line-height:1.45;max-width:30ch;text-shadow:0 1px 8px rgba(0,0,0,.4)}',
    '.icons{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-bottom:26px}',
    '.icons a{width:48px;height:48px;border-radius:50%;background:var(--btn);color:var(--btntext);display:grid;place-items:center;transition:transform .15s}.icons a:hover{transform:translateY(-2px)}.icons svg{width:24px;height:24px}',
    'h2{font-family:"Fredoka",system-ui,sans-serif;font-weight:500;font-size:20px;margin:0 0 14px}',
    '.grp{width:100%;margin-bottom:22px}.links{width:100%;display:flex;flex-direction:column;gap:12px}',
    '.links a{display:flex;align-items:center;justify-content:center;gap:10px;background:var(--btn);color:var(--btntext);text-decoration:none;font-weight:700;font-size:16px;padding:14px 18px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.2);transition:transform .15s}.links a:hover{transform:translateY(-2px)}',
    '.links svg{width:20px;height:20px;flex:none}.links small{display:block;font-weight:500;font-size:12px;opacity:.7}',
    '.links .gr{border:3px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,#4285f4 0 25%,#ea4335 25% 50%,#fbbc05 50% 75%,#34a853 75% 100%) border-box}',
    '.txtb{width:100%;margin:0 0 22px;font-size:15px;line-height:1.5;white-space:pre-line;text-shadow:0 1px 8px rgba(0,0,0,.4)}.txtb h2{margin-bottom:6px}.txtb p{margin:0}',
    '.foot{margin:10px 0 0;font-size:12.5px;opacity:.85}.foot a{color:#fff;font-weight:700}',
    'a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}',
    '@media (prefers-reduced-motion:reduce){*{transition:none!important}}',
  ].join('\n');
  var OWN = { instagram: '#d6249f', tiktok: '#111111', facebook: '#1877f2', web: '#0e7c93', whatsapp: '#1f9d57', youtube: '#e11d1d', linkedin: '#0a66c2', mail: '#c2410c', phone: '#0e7c93', star: '#f4b400', menu: '#e8452c', location: '#e8452c', calendar: '#e8452c' };
  function ic(name) { return '<span style="color:' + (OWN[name] || '#0b2f3f') + ';display:inline-flex">' + svg(name === 'text' ? 'web' : name) + '</span>'; }
  function link(it) {
    var h = X.href(it); if (!h) return '';
    return '<a' + (it.tone === 'gold' ? ' class="gr"' : '') + ' href="' + esc(h) + '"' + X.ext(h) + (it.type === 'file' ? ' download' : '') + '>' + ic(it.icon) + '<span>' + esc(it.title) + (it.subtitle ? '<small>' + esc(it.subtitle) + '</small>' : '') + '</span></a>';
  }
  function section(s) {
    if (s.type === 'links') { var b = (s.items || []).map(link).join(''); return b || s.label ? '<div class="grp">' + (s.label ? '<h2>' + esc(s.label) + '</h2>' : '') + (b ? '<nav class="links">' + b + '</nav>' : '') + '</div>' : ''; }
    if (s.type === 'text' || s.type === 'highlight') return s.title || s.text ? '<div class="txtb">' + (s.title ? '<h2>' + esc(s.title) + '</h2>' : '') + (s.text ? '<p>' + esc(s.text) + '</p>' : '') + '</div>' : '';
    return '';
  }
  function cartaBlock(c) {
    if (!c || !c.url) return '';
    return '<div class="grp"><nav class="links"><a class="gr" href="' + esc(c.url) + '">' + ic(c.icon || 'menu') + '<span>' + esc(c.title || 'Carta') + (c.subtitle ? '<small>' + esc(c.subtitle) + '</small>' : '') + '</span></a></nav></div>';
  }
  function reservaBlock(c) {
    if (!c || !c.url) return '';
    return '<div class="grp"><nav class="links"><a class="gr" href="' + esc(c.url) + '">' + ic('calendar') + '<span>' + esc(c.title || 'Reservar') + (c.subtitle ? '<small>' + esc(c.subtitle) + '</small>' : '') + '</span></a></nav></div>';
  }
  function render(d) {
    d = d || {};
    var ink = X.hex(d.accent, ''), q = (d.quick || []).map(function (it) {
      var h = X.href(it); if (!h) return '';
      return '<a href="' + esc(h) + '"' + X.ext(h) + ' aria-label="' + esc(it.title || it.icon) + '">' + ic(it.icon) + '</a>';
    }).join('');
    return (ink ? '<style>:root{--ink:' + ink + ';--btntext:' + ink + '}</style>' : '') + '<div class="bg" aria-hidden="true"' + (d.bg ? ' style="--bg-img:' + X.cssUrl(d.bg) + '"' : '') + '></div><div class="shade" aria-hidden="true"></div><main>' +
      (d.avatar ? '<img class="logo" alt="' + esc(d.name) + '" src="' + esc(d.avatar) + '">' : '<div class="logo ph" aria-hidden="true">' + esc(X.initials(d.name)) + '</div>') +
      '<h1>' + esc(d.name) + '</h1>' + (d.bio ? '<p class="desc">' + esc(d.bio) + '</p>' : '') + (q ? '<div class="icons">' + q + '</div>' : '') +
      cartaBlock(d.carta) + (d.catalogo && d.catalogo.url ? cartaBlock(Object.assign({ icon: 'menu', title: 'Catálogo' }, d.catalogo)) : '') + reservaBlock(d.reservas) + (d.sections || []).map(section).join('') + X.footer(d.footer, 'foot') + '</main>';
  }
  function defaults() {
    return {
      name: 'Nombre del negocio', role: '', tagline: '', bio: 'Cuenta en una frase qué ofreces. Síguenos en nuestras redes.',
      avatar: '', cover: '', coverAlt: '', bg: '', chips: [], stats: [],
      quick: [{ type: 'link', icon: 'instagram', title: 'Instagram', url: '' }, { type: 'link', icon: 'tiktok', title: 'TikTok', url: '' }, { type: 'link', icon: 'facebook', title: 'Facebook', url: '' }, { type: 'link', icon: 'star', title: 'Reseñas', url: '' }],
      sections: [{ id: 's1', type: 'links', label: 'Nuestras redes', items: [
        { type: 'link', icon: 'instagram', title: 'Instagram', subtitle: '', url: '', tone: 'brand' },
        { type: 'link', icon: 'tiktok', title: 'TikTok', subtitle: '', url: '', tone: 'brand' },
        { type: 'link', icon: 'facebook', title: 'Facebook', subtitle: '', url: '', tone: 'brand' },
        { type: 'link', icon: 'web', title: 'Visita nuestra web', subtitle: '', url: '', tone: 'brand' },
        { type: 'link', icon: 'star', title: 'Déjanos tu reseña en Google', subtitle: '', url: '', tone: 'gold' } ] }],
      footer: { text: '', linkText: '', linkUrl: '' },
    };
  }
  var presets = { demo: function () { var d = defaults(); d.name = 'Nombre del Negocio'; d.bio = 'Cuenta en una frase qué ofreces. Síguenos en nuestras redes.'; return d; } };
  return { meta: meta, css: css, render: render, defaults: defaults, presets: presets, icons: Object.keys(X.ICON).concat(['text']) };
});
