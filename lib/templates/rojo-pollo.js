// Plantilla · Tarjeta comercial roja y amarilla (logo con aro amarillo, subtítulo cursivo, redes blancas y botones píldora).
// Diseño de la tarjeta original de MURUHUAY; solo cambia el contenido.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./_icons'));
  else root.PROFILE_TPL = factory(root.PFX);
})(typeof self !== 'undefined' ? self : this, function (X) {
  var esc = X.esc, svg = X.svg;
  var meta = {
    id: 'rojo-pollo', name: 'Comercial · rojo y amarillo',
    desc: 'Logo grande con aro amarillo, subtítulo cursivo, redes redondas y botones píldora. Para pollerías, chifas y restaurantes.',
    sections: ['links', 'text'],
    fontsHref: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Great+Vibes&display=swap',
    themeColor: '#d71920', kinds: ['commercial'],
    form: {
      avatar: { label: 'Logo del negocio', hint: 'Cuadrado. Se muestra en círculo grande con aro amarillo.' },
      name: 'Nombre del negocio (se muestra en mayúsculas)', role: false,
      tagline: { label: 'Subtítulo en letra cursiva', ph: 'pollería y chifa' }, bio: { label: 'Frase en cápsula (separa con •)', max: 100 },
      cover: false, bg: false, chips: false, stats: false,
      quick: { label: 'Redes redondas', hint: 'Los círculos blancos bajo el nombre. Hasta 5.' },
      sections: ['links', 'text'], sectionNames: { links: 'Botones', text: 'Mensaje de agradecimiento (letra cursiva)' },
      palette: false, style: false, accent: { label: 'Color principal (rojo)', def: '#d71920' }, buttonTones: { brand: 'Botón blanco', gold: 'Botón destacado amarillo' },
    },
  };
  var css = [
    ':root{--g:#ffc800;--r:#d71920;--o:#ff7a1a}',
    '*{box-sizing:border-box}html,body{margin:0;color:#fff;font-family:Poppins,system-ui,sans-serif}',
    'body{min-height:100vh;background:radial-gradient(circle at 50% 0,#ff7a1a 0,transparent 45%),radial-gradient(circle at 100% 100%,#ffc80055,transparent 45%),linear-gradient(160deg,var(--r),color-mix(in srgb,var(--r) 55%,#000))}',
    '.w{max-width:540px;margin:auto;padding:30px 18px 20px}',
    '.hero{display:flex;flex-direction:column;align-items:center;gap:12px;margin-bottom:22px;text-align:center}',
    '.hero img,.hero .ph{width:150px;height:150px;border-radius:50%;object-fit:cover;border:5px solid var(--g);box-shadow:0 10px 30px #0006;background:#fff}',
    '.hero .ph{display:grid;place-items:center;color:var(--r);font-weight:800;font-size:3rem}',
    'h1{margin:0;font-size:clamp(28px,9vw,40px);font-weight:800;letter-spacing:2px;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.35),0 6px 14px #0005;line-height:1;text-transform:uppercase;overflow-wrap:anywhere}',
    '.sc{font-family:"Great Vibes",cursive;font-size:32px;color:var(--g);margin:2px 0}',
    '.tg{font-size:13px;font-weight:600;background:#00000033;border-radius:999px;padding:6px 14px;display:inline-block}',
    '.so{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:12px}.so a{color:var(--r);background:#fff;border-radius:50%;width:40px;height:40px;display:grid;place-items:center}.so svg{width:20px;height:20px}',
    '.b{display:flex;align-items:center;height:58px;margin:12px 0;padding:0 10px;border-radius:999px;background:#fff;color:#4a0a0d;text-decoration:none;font-weight:700;font-size:16px;box-shadow:0 5px 0 #0003;transition:.2s}',
    '.b:hover,.b:active{transform:translateY(-3px);box-shadow:0 9px 16px #0004}',
    '.b i{color:#fff;background:var(--r);border-radius:50%;display:grid;place-items:center;width:40px;height:40px;flex:none}.b i svg{width:22px;height:22px}',
    '.b span{flex:1;text-align:center;min-width:0;overflow-wrap:anywhere;line-height:1.2}.b span small{display:block;font-weight:500;font-size:11px;opacity:.7}.b em{font-style:normal;color:#d7192099;width:30px;text-align:center}',
    '.b.y{background:var(--g);color:#16110f;font-size:18px}.b.y i{background:#16110f;color:var(--g)}.b.y em{color:#16110f99}',
    '.th{font-family:"Great Vibes",cursive;font-size:32px;text-align:center;color:var(--g);margin:30px 0 14px;line-height:1.15;white-space:pre-line}',
    '.f{text-align:center;font-size:12px;letter-spacing:2px;color:#ffe9c0;border-top:1px solid #ffffff44;padding-top:14px;margin:0;text-transform:uppercase}.f a{color:var(--g);text-decoration:none;border-bottom:1px solid var(--g);font-weight:700}',
    'a:focus-visible{outline:3px solid #fff;outline-offset:3px}',
    '@media (prefers-reduced-motion:reduce){.b{transition:none}.b:hover{transform:none}}',
  ].join('\n');
  function pill(it, cls) {
    var h = X.href(it); if (!h) return '';
    return '<a class="b' + (cls ? ' ' + cls : '') + '" href="' + esc(h) + '"' + X.ext(h) + (it.type === 'file' ? ' download' : '') + '><i>' + svg(it.icon === 'text' ? 'web' : it.icon) + '</i><span>' + esc(it.title) + (it.subtitle ? '<small>' + esc(it.subtitle) + '</small>' : '') + '</span><em>⋮</em></a>';
  }
  function special(c, dflt, cls) { return c && c.url ? pill({ type: 'link', url: c.url, icon: c.icon || dflt.icon, title: c.title || dflt.title, subtitle: c.subtitle || '' }, cls) : ''; }
  function section(s) {
    if (s.type === 'links') return (s.items || []).map(function (it) { return pill(it, it.tone === 'gold' ? 'y' : ''); }).join('');
    if (s.type === 'text' || s.type === 'highlight') return s.title || s.text ? '<div class="th">' + esc(s.title || s.text) + '</div>' : '';
    return '';
  }
  function render(d) {
    d = d || {}; var acc = X.hex(d.accent, '');
    var q = (d.quick || []).map(function (it) { var h = X.href(it); return h ? '<a href="' + esc(h) + '"' + X.ext(h) + ' aria-label="' + esc(it.title || it.icon) + '">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</a>' : ''; }).join('');
    var f = d.footer || {};
    return (acc ? '<style>:root{--r:' + acc + '}</style>' : '') + '<div class="w"><div class="hero">' +
      (d.avatar ? '<img src="' + esc(d.avatar) + '" alt="' + esc(d.name) + '">' : '<div class="ph" aria-hidden="true">' + esc(X.initials(d.name)) + '</div>') +
      '<div class="t"><h1>' + esc(d.name) + '</h1>' + (d.tagline ? '<div class="sc">' + esc(d.tagline) + '</div>' : '') + (d.bio ? '<div class="tg">' + esc(d.bio) + '</div>' : '') + (q ? '<div class="so">' + q + '</div>' : '') + '</div></div>' +
      special(d.carta, { icon: 'menu', title: 'Carta virtual' }, 'y') + special(d.catalogo, { icon: 'menu', title: 'Catálogo' }, d.carta ? '' : 'y') + special(d.reservas, { icon: 'calendar', title: 'Reservar' }, d.carta || d.catalogo ? '' : 'y') +
      (d.sections || []).map(section).join('') +
      (f.text || f.linkText ? '<div class="f">' + esc(f.text || '') + (f.linkText ? ' ' + (f.linkUrl ? '<a href="' + esc(f.linkUrl) + '" target="_blank" rel="noopener">' + esc(f.linkText) + '</a>' : esc(f.linkText)) : '') + '</div>' : '') + '</div>';
  }
  function defaults() {
    return {
      name: 'Nombre del negocio', role: '', tagline: 'tu rubro', bio: 'Producto 1 • Producto 2 • Delivery', avatar: '', cover: '', coverAlt: '', bg: '', chips: [], stats: [],
      quick: [{ type: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', phone: '', msg: 'Hola, quiero hacer un pedido.' }, { type: 'link', icon: 'tiktok', title: 'TikTok', url: '' }, { type: 'link', icon: 'facebook', title: 'Facebook', url: '' }],
      sections: [
        { id: 's1', type: 'links', label: '', items: [
          { type: 'whatsapp', icon: 'whatsapp', title: 'Escríbenos al WhatsApp', subtitle: '', phone: '', msg: 'Hola, quiero hacer un pedido.', tone: 'brand' },
          { type: 'link', icon: 'tiktok', title: 'TikTok', subtitle: '', url: '', tone: 'brand' },
          { type: 'link', icon: 'facebook', title: 'Facebook', subtitle: '', url: '', tone: 'brand' },
          { type: 'link', icon: 'star', title: 'Déjanos una reseña en Google', subtitle: '', url: '', tone: 'brand' } ] },
        { id: 's2', type: 'text', label: '', title: '¡Gracias por ser parte de nuestra familia!', text: '' } ],
      footer: { text: '', linkText: '', linkUrl: '' },
    };
  }
  var presets = { demo: function () { var d = defaults(); d.name = 'Nombre del Negocio'; d.tagline = 'tu rubro'; return d; } };
  return { meta: meta, css: css, render: render, defaults: defaults, presets: presets, icons: Object.keys(X.ICON).concat(['text']) };
});
