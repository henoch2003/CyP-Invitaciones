// Plantilla · Comercial negro y dorado (salones, spas, barberías, joyerías, boutiques).
// Diseño de la tarjeta "Maly Salón y Spa": banner con logo, redes doradas, botones píldora con borde dorado y firma en letra cursiva.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./_icons'));
  else root.PROFILE_TPL = factory(root.PFX);
})(typeof self !== 'undefined' ? self : this, function (X) {
  var esc = X.esc, svg = X.svg;
  var meta = {
    id: 'oro-negro', name: 'Comercial · negro y dorado',
    desc: 'Banner con tu logo, redes doradas y botones píldora con borde dorado. Elegante, para salones, spas, barberías y boutiques.',
    sections: ['links', 'text'],
    fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Great+Vibes&display=swap',
    themeColor: '#050505', kinds: ['commercial'],
    form: {
      avatar: { label: 'Logo del negocio', hint: 'Si no subes banner, se muestra en círculo con aro dorado.' },
      name: 'Nombre del negocio', role: false,
      tagline: { label: 'Subtítulo en letra cursiva', ph: 'Belleza, estilo, bienestar' }, bio: { label: 'Frase corta (opcional)', max: 100 },
      cover: { label: 'Banner con el logo (opcional)', hint: 'Horizontal, con fondo negro. Si lo subes, reemplaza al logo circular. Ideal 1200 × 700.', shape: 'wide' }, bg: false, chips: false, stats: false,
      quick: { label: 'Redes doradas', hint: 'Los iconos dorados bajo el logo. Hasta 5.' },
      sections: ['links', 'text'], sectionNames: { links: 'Botones', text: 'Mensaje de agradecimiento (letra cursiva)' },
      palette: false, style: false, accent: { label: 'Color dorado', def: '#d9aa4f' }, buttonTones: { brand: 'Botón con borde dorado', gold: 'Botón destacado (dorado lleno)' },
    },
  };
  var css = [
    ':root{--bg:#050505;--gold:#d9aa4f;--gl:color-mix(in srgb,var(--gold) 62%,#fff);--gd:color-mix(in srgb,var(--gold) 68%,#000);--ink:#ecdcb2;--serif:"Cormorant Garamond",Georgia,"Times New Roman",serif;--script:"Great Vibes","Brush Script MT",cursive;color-scheme:dark}',
    '*{box-sizing:border-box}html,body{margin:0}',
    'body{min-height:100vh;background:radial-gradient(80% 36% at 50% 0,color-mix(in srgb,var(--gold) 13%,transparent),transparent 70%),var(--bg);color:var(--ink);font-family:var(--serif);padding:28px max(16px,env(safe-area-inset-right)) 40px max(16px,env(safe-area-inset-left))}',
    '.w{max-width:560px;margin:0 auto;display:flex;flex-direction:column;align-items:center}',
    '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.hero{position:relative;width:100%;text-align:center}',
    '.hero .ban{display:block;width:100%;height:auto;max-height:340px;object-fit:cover}',
    '.hero.b::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 18px 16px var(--bg)}',
    '.logo,.ph{width:160px;height:160px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);padding:5px;background:var(--bg);box-shadow:0 0 0 1px var(--gd),0 14px 34px -12px color-mix(in srgb,var(--gold) 55%,transparent)}',
    '.ph{display:grid;place-items:center;margin:0 auto;color:var(--gold);font:600 3.2rem var(--serif)}.logo{display:block;margin:0 auto}',
    'h1{margin:14px 0 0;font:400 clamp(2.6rem,12vw,3.6rem)/1.05 var(--script);color:var(--gold);text-wrap:balance;overflow-wrap:anywhere}',
    '.sc{margin:4px 0 0;font-size:1.15rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gd)}',
    '.tg{margin:12px auto 0;max-width:30em;font-size:1.15rem;line-height:1.4;color:var(--ink);text-wrap:balance}',
    '.so{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:18px 0 0;padding:0}',
    '.so a{display:grid;place-items:center;width:44px;height:44px;color:var(--gold);border:1px solid var(--gd);border-radius:50%;transition:color .2s,border-color .2s,transform .2s,background .2s}',
    '.so a:hover{color:var(--gl);border-color:var(--gl);transform:translateY(-2px);background:color-mix(in srgb,var(--gold) 10%,transparent)}.so svg{width:21px;height:21px}',
    '.ls{width:100%;margin:24px 0 0;display:flex;flex-direction:column;gap:14px}',
    '.row{display:flex;align-items:center;min-height:62px;padding:0 8px 0 10px;border:1px solid var(--gold);border-radius:999px;background:color-mix(in srgb,var(--gold) 5%,transparent);color:var(--gl);text-decoration:none;transition:background-color .2s,box-shadow .2s,border-color .2s,transform .15s;animation:rise .6s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--i,0)*70ms)}',
    '.row:hover{background:color-mix(in srgb,var(--gold) 12%,transparent);border-color:var(--gl);box-shadow:0 0 20px color-mix(in srgb,var(--gold) 28%,transparent)}.row:active{transform:scale(.985)}',
    '.row .ico{flex:none;width:42px;height:42px;display:grid;place-items:center;color:var(--gold)}.row .ico svg{width:30px;height:30px}',
    '.row .tx{flex:1;min-width:0;padding:0 10px;text-align:center;font-size:1.25rem;font-weight:600;letter-spacing:.03em;line-height:1.15;overflow-wrap:anywhere}',
    '.row .tx small{display:block;margin-top:2px;font-size:.9rem;font-weight:500;letter-spacing:.04em;color:var(--gd)}',
    '.row .dt{flex:none;width:42px;text-align:center;color:var(--gd);font-size:1.2rem;line-height:1}',
    '.row.hl{background:linear-gradient(180deg,var(--gl),var(--gold));border-color:var(--gold);color:#1a1304;box-shadow:0 12px 26px -14px var(--gold)}',
    '.row.hl .ico,.row.hl .dt,.row.hl .tx small{color:#1a1304}.row.hl:hover{filter:brightness(1.06);background:linear-gradient(180deg,var(--gl),var(--gold))}',
    '.th{margin:34px 0 0;font:400 clamp(1.8rem,7.5vw,2.2rem)/1.2 var(--script);color:var(--gold);text-align:center;text-wrap:balance;white-space:pre-line}',
    '.rule{width:72%;height:1px;border:0;margin:18px 0 0;background:linear-gradient(90deg,transparent,var(--gd),transparent)}',
    '.f{margin:16px 0 0;font-size:.95rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gd);text-align:center}.f a{color:var(--gold);text-decoration:none;border-bottom:1px solid var(--gd);padding-bottom:1px}.f a:hover{color:var(--gl);border-color:var(--gl)}',
    'a:focus-visible{outline:3px solid var(--gl);outline-offset:3px}',
    '@keyframes rise{from{opacity:0;transform:translateY(14px)}}',
    '@media(min-width:760px){body{padding-top:52px}.w{max-width:600px}.ls{gap:16px}.row{min-height:66px}}',
    '@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}',
  ].join('\n');
  var n = 0;
  function row(it, hl) {
    var h = X.href(it); if (!h) return '';
    return '<a class="row' + (hl ? ' hl' : '') + '" style="--i:' + (n++) + '" href="' + esc(h) + '"' + X.ext(h) + (it.type === 'file' ? ' download' : '') + '><span class="ico">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</span><span class="tx">' + esc(it.title) + (it.subtitle ? '<small>' + esc(it.subtitle) + '</small>' : '') + '</span><span class="dt" aria-hidden="true">⋮</span></a>';
  }
  function special(c, dflt, hl) { return c && c.url ? row({ type: 'link', url: c.url, icon: c.icon || dflt.icon, title: c.title || dflt.title, subtitle: c.subtitle || '' }, hl) : ''; }
  function render(d) {
    d = d || {}; n = 0; var acc = X.hex(d.accent, ''), f = d.footer || {};
    var q = (d.quick || []).map(function (it) { var h = X.href(it); return h ? '<a href="' + esc(h) + '"' + X.ext(h) + ' aria-label="' + esc(it.title || it.icon) + '">' + svg(it.icon === 'text' ? 'web' : it.icon) + '</a>' : ''; }).join('');
    var banner = d.cover || '';
    var hero = banner
      ? '<div class="hero b"><img class="ban" src="' + esc(banner) + '" alt="' + esc(d.name) + '"></div><h1 class="sr">' + esc(d.name) + '</h1>'
      : '<div class="hero">' + (d.avatar ? '<img class="logo" src="' + esc(d.avatar) + '" alt="' + esc(d.name) + '">' : '<div class="ph" aria-hidden="true">' + esc(X.initials(d.name)) + '</div>') + '<h1>' + esc(d.name) + '</h1></div>';
    var links = special(d.carta, { icon: 'menu', title: 'Catálogo virtual' }, true) + special(d.catalogo, { icon: 'menu', title: 'Catálogo virtual' }, !d.carta) + special(d.reservas, { icon: 'calendar', title: 'Reservar cita' }, !d.carta && !d.catalogo) +
      (d.sections || []).map(function (s) {
        if (s.type === 'links') return (s.items || []).map(function (it) { return row(it, it.tone === 'gold'); }).join('');
        return '';
      }).join('');
    var texts = (d.sections || []).map(function (s) { return (s.type === 'text' || s.type === 'highlight') && (s.title || s.text) ? '<p class="th">' + esc(s.title || s.text) + '</p>' : ''; }).join('');
    return (acc ? '<style>:root{--gold:' + acc + '}</style>' : '') + '<div class="w">' + hero +
      (d.tagline ? '<p class="sc">' + esc(d.tagline) + '</p>' : '') + (d.bio ? '<p class="tg">' + esc(d.bio) + '</p>' : '') +
      (q ? '<div class="so">' + q + '</div>' : '') + (links ? '<div class="ls">' + links + '</div>' : '') + texts + (texts ? '<hr class="rule">' : '') +
      (f.text || f.linkText ? '<p class="f">' + esc(f.text || '') + (f.linkText ? ' ' + (f.linkUrl ? '<a href="' + esc(f.linkUrl) + '" target="_blank" rel="noopener">' + esc(f.linkText) + '</a>' : esc(f.linkText)) : '') + '</p>' : '') + '</div>';
  }
  function defaults() {
    return {
      name: 'Nombre del negocio', role: '', tagline: 'Belleza, estilo, bienestar', bio: '', avatar: '', cover: '', coverAlt: '', bg: '', chips: [], stats: [],
      quick: [{ type: 'link', icon: 'instagram', title: 'Instagram', url: '' }, { type: 'link', icon: 'tiktok', title: 'TikTok', url: '' }, { type: 'link', icon: 'facebook', title: 'Facebook', url: '' }, { type: 'whatsapp', icon: 'whatsapp', title: 'WhatsApp', phone: '', msg: 'Hola, me gustaría reservar una cita.' }],
      sections: [
        { id: 's1', type: 'links', label: '', items: [
          { type: 'whatsapp', icon: 'whatsapp', title: 'Escríbenos al WhatsApp', subtitle: '', phone: '', msg: 'Hola, me gustaría reservar una cita.', tone: 'brand' },
          { type: 'link', icon: 'tiktok', title: 'TikTok', subtitle: '', url: '', tone: 'brand' },
          { type: 'link', icon: 'instagram', title: 'Instagram', subtitle: '', url: '', tone: 'brand' },
          { type: 'link', icon: 'facebook', title: 'Facebook', subtitle: '', url: '', tone: 'brand' } ] },
        { id: 's2', type: 'text', label: '', title: '¡Gracias por ser parte de nuestra familia!', text: '' } ],
      footer: { text: '', linkText: '', linkUrl: '' },
    };
  }
  var presets = {
    demo: function () { var d = defaults(); d.name = 'Nombre del Negocio'; return d; },
    salon: function () { var d = defaults(); d.name = 'Maly Salón y Spa'; d.tagline = 'Belleza, estilo, bienestar'; d.quick[3].msg = d.sections[0].items[0].msg = 'Hola, me gustaría reservar una cita en Maly salón y spa.'; return d; },
  };
  return { meta: meta, css: css, render: render, defaults: defaults, presets: presets, icons: Object.keys(X.ICON).concat(['text']) };
});
