// Módulo "Carta" (menú de restaurante, catálogo de tienda…). Se guarda aparte del perfil: pf:catalogs  cid -> catalogo
// Forma (v2):
//  { v:2, mode:'food'|'store', title:'Carta', subtitle:'', welcome:'', currency:'S/', whatsapp:'', cart:true,
//    delivery:true, pickup:true, deliveryFee:0, deliveryNote:'', orderIntro:'',
//    theme:'light'|'dark', accent:'#e65127', accent2:'#0a2239', layout:'cards'|'grid'|'list',
//    closed:false, closedMsg:'', bannerOn:false, bannerText:'', bannerEnds:'' (ISO),
//    sections:[{ id, name, items:[{ id, name, desc, price, image, tag, serves, soldOut, featured, spice, stock, preorder,
//                                    variants:[{ name, price }] }] }] }
const crypto = require('crypto');
const D = require('./defaults');

const MODES = ['food', 'store', 'service'];
const TPLS = ['classic', 'barber', 'spa'];
const LAYOUTS = ['cards', 'grid', 'list'];
const LIMITS = { sections: 20, items: 200, variants: 8, stock: 99, preorder: 7 };
const SUGGEST = {
  food: ['Promos', 'Combos', 'Platos de fondo', 'Entradas', 'Bebidas', 'Postres', 'Adicionales'],
  store: ['Novedades', 'Polos', 'Pantalones', 'Accesorios', 'Ofertas'],
  service: ['Cortes', 'Barba', 'Combos', 'Faciales', 'Masajes', 'Manos y pies', 'Paquetes'],
};
const MODE_TEXT = {
  food: { title: 'Carta', subtitle: 'Mira la carta y pide por WhatsApp', icon: 'menu' },
  store: { title: 'Catálogo', subtitle: 'Mira los productos y pide por WhatsApp', icon: 'bag' },
  service: { title: 'Servicios', subtitle: 'Mira los servicios y reserva tu cita por WhatsApp', icon: 'calendar' },
};
// Colores de partida (coral + azul marino, como la carta de referencia)
const BRAND = { food: { accent: '#e65127', accent2: '#0a2239' }, store: { accent: '#1f2a44', accent2: '#111111' }, service: { accent: '#1f2a44', accent2: '#111111' } };
// Plantillas visuales. "classic" toma los colores del modo; barbería y spa traen su propia paleta, tipografía y decoración (carta.css).
const TEMPLATES = {
  classic: { label: 'Clásica', hint: 'Limpia y versátil: comida, ropa, accesorios.' },
  barber: { label: 'Barbería', hint: 'Oscura con dorado, estilo cartel de barbería.', accent: '#c9a24d', accent2: '#17171a', theme: 'dark', layout: 'list', title: 'Servicios' },
  spa: { label: 'Salón & Spa', hint: 'Suave y elegante, tonos arcilla y verde.', accent: '#a8735b', accent2: '#2f4a3f', theme: 'light', layout: 'cards', title: 'Tratamientos' },
};
// Colores / estilo de partida para una plantilla en un modo
function tplPreset(tpl, mode) {
  const t = TEMPLATES[tpl] || TEMPLATES.classic, b = BRAND[mode] || BRAND.food;
  return { accent: t.accent || b.accent, accent2: t.accent2 || b.accent2, theme: t.theme || 'light', layout: t.layout || (mode === 'food' ? 'cards' : 'grid') };
}

const S = D.S, L = D.L;
const rid = () => crypto.randomBytes(4).toString('hex');
const pick = (v, list, d) => (list.includes(v) ? v : d);
const HEX = (v, d) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim().toLowerCase() : d);
const BOOL = (v, d) => (typeof v === 'boolean' ? v : d);
function money(v) {
  if (v === '' || v == null) return null;
  const n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.'));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.min(999999, Math.round(n * 100) / 100);
}
// entero entre 1 y max (o null si viene vacío / inválido)
function intOrNull(v, max) {
  if (v === '' || v == null) return null;
  const n = Math.trunc(Number(v));
  return Number.isFinite(n) && n >= 1 ? Math.min(max, n) : null;
}
function isoOrEmpty(v) {
  if (typeof v !== 'string' || !v) return '';
  const t = Date.parse(v);
  return Number.isFinite(t) ? new Date(t).toISOString() : '';
}

function cleanVariant(v) {
  v = v && typeof v === 'object' ? v : {};
  return { name: S(v.name, 40), price: money(v.price) == null ? 0 : money(v.price) };
}
function cleanItem(i, cid, seen) {
  i = i && typeof i === 'object' ? i : {};
  let id = S(i.id, 24).replace(/[^\w-]/g, '') || rid();
  while (seen.has(id)) id += 'x';
  seen.add(id);
  const pre = Math.trunc(Number(i.preorder));
  const o = {
    id, name: S(i.name, 80), desc: L(i.desc, 300), price: money(i.price),
    image: D.ownBlob(i.image, cid), tag: S(i.tag, 24), serves: S(i.serves, 40),
    soldOut: BOOL(i.soldOut, false), featured: BOOL(i.featured, false), spice: BOOL(i.spice, false),
    stock: intOrNull(i.stock, LIMITS.stock),
    preorder: Number.isFinite(pre) && pre >= 1 ? Math.min(LIMITS.preorder, pre) : 0,
    variants: (Array.isArray(i.variants) ? i.variants : []).slice(0, LIMITS.variants).map(cleanVariant).filter((v) => v.name),
  };
  if (o.variants.length) o.price = null; // con tamaños/tallas, el precio sale de cada opción
  return o;
}

function defaultCatalog(mode, tpl) {
  mode = pick(mode, MODES, 'food');
  tpl = pick(tpl, TPLS, 'classic');
  const t = MODE_TEXT[mode], pr = tplPreset(tpl, mode);
  const item = (x) => Object.assign({ id: 'p' + rid(), name: '', desc: '', price: null, image: '', tag: '', serves: '', soldOut: false, featured: false, spice: false, stock: null, preorder: 0, variants: [] }, x);
  const svc = (name, desc, price, dur, x) => item(Object.assign({ name, desc, price, serves: dur }, x || {}));
  const svcSections = tpl === 'spa' ? [
    { id: 's' + rid(), name: 'Faciales', items: [
      svc('Limpieza facial profunda', 'Extracción, vapor y mascarilla según tu tipo de piel.', 90, '60 min', { tag: 'Más pedido', featured: true }),
      svc('Hidratación con ácido hialurónico', 'Luminosidad y confort inmediato.', 120, '75 min'),
    ] },
    { id: 's' + rid(), name: 'Masajes', items: [
      svc('Masaje relajante', 'Aceites tibios y maniobras suaves para soltar la tensión.', null, '', { variants: [{ name: '30 min', price: 55 }, { name: '60 min', price: 95 }, { name: '90 min', price: 130 }] }),
      svc('Piedras calientes', 'Calor profundo para espalda y cuello.', 140, '90 min', { tag: 'Nuevo' }),
    ] },
    { id: 's' + rid(), name: 'Manos y pies', items: [
      svc('Manicure spa', 'Exfoliación, hidratación y esmaltado.', 45, '50 min'),
      svc('Pedicure spa', 'Baño de sales, exfoliación y esmaltado.', 60, '60 min'),
    ] },
    { id: 's' + rid(), name: 'Paquetes', items: [
      svc('Día de spa', 'Masaje relajante + facial + manicure, con infusión de bienvenida.', 280, '3 h', { tag: 'Para regalar', featured: true }),
    ] },
  ] : [
    { id: 's' + rid(), name: 'Cortes', items: [
      svc('Corte clásico', 'Tijera o máquina, lavado y peinado con producto.', 25, '30 min', { tag: 'Más pedido', featured: true }),
      svc('Fade / degradado', 'Degradado a tu medida, acabado con navaja.', 30, '40 min'),
      svc('Corte niño', 'Hasta 12 años.', 20, '25 min'),
    ] },
    { id: 's' + rid(), name: 'Barba', items: [
      svc('Perfilado de barba', 'Diseño y líneas definidas con navaja.', 18, '20 min'),
      svc('Afeitado con toalla caliente', 'El ritual completo: vapor, espuma y navaja.', 28, '30 min', { tag: 'Premium' }),
    ] },
    { id: 's' + rid(), name: 'Combos', items: [
      svc('Corte + barba', 'Corte a elección más perfilado de barba.', 40, '55 min', { tag: 'Ahorra S/ 3', featured: true }),
      svc('Servicio VIP', 'Corte, afeitado con toalla caliente, mascarilla y bebida.', 65, '1 h 20 min'),
    ] },
  ];
  return {
    v: 2, mode, tpl, title: tpl !== 'classic' && TEMPLATES[tpl].title ? TEMPLATES[tpl].title : t.title, subtitle: t.subtitle, welcome: '', currency: 'S/', whatsapp: '', cart: true,
    delivery: mode !== 'service', pickup: true, deliveryFee: 0, deliveryNote: '', orderIntro: mode === 'service' ? 'Hola, quiero reservar una cita:' : '',
    theme: pr.theme, accent: pr.accent, accent2: pr.accent2, layout: pr.layout,
    closed: false, closedMsg: '', bannerOn: false, bannerText: '', bannerEnds: '',
    sections: mode === 'service' ? svcSections : mode === 'food' ? [
      { id: 's' + rid(), name: 'Promos', items: [
        item({ name: 'Combo familiar', desc: 'Describe qué incluye: platos, acompañamientos y bebida.', price: 59.9, tag: 'Más pedido', serves: '3–4 personas', featured: true }),
      ] },
      { id: 's' + rid(), name: 'Bebidas', items: [
        item({ name: 'Chicha morada', desc: 'Casera y bien heladita.', variants: [{ name: 'Vaso', price: 4 }, { name: 'Jarra 1 L', price: 12 }] }),
      ] },
    ] : [
      { id: 's' + rid(), name: 'Novedades', items: [
        item({ name: 'Polo básico', desc: 'Algodón peinado. Elige tu talla.', tag: 'Nuevo', variants: [{ name: 'S', price: 39 }, { name: 'M', price: 39 }, { name: 'L', price: 39 }] }),
      ] },
    ],
  };
}

function sanitizeCatalog(inp, cid, prev) {
  const p = prev || defaultCatalog('food');
  const legacy = !p.v; // cartas guardadas antes del rediseño: pasan al estilo nuevo sin perder nada
  const i = inp && typeof inp === 'object' ? inp : {};
  const has = (k) => k in i;
  const o = { v: 2 };
  o.mode = pick(i.mode, MODES, p.mode || 'food');
  o.tpl = pick(i.tpl, TPLS, p.tpl || 'classic');
  const br = BRAND[o.mode];
  o.title = S(i.title, 24, p.title) || MODE_TEXT[o.mode].title;
  o.subtitle = S(i.subtitle, 90, p.subtitle || '');
  o.welcome = L(i.welcome, 240, p.welcome || '');
  o.currency = S(i.currency, 4, p.currency || 'S/') || 'S/';
  o.whatsapp = has('whatsapp') ? (typeof i.whatsapp === 'string' ? i.whatsapp.replace(/\D/g, '').slice(0, 15) : '') : (p.whatsapp || '');
  o.cart = BOOL(i.cart, p.cart !== false);
  o.delivery = BOOL(i.delivery, p.delivery !== false);
  o.pickup = BOOL(i.pickup, p.pickup !== false);
  if (o.mode === 'service') { o.delivery = false; o.pickup = true; o.deliveryFee = 0; }
  if (!o.delivery && !o.pickup) o.pickup = true;
  o.deliveryFee = has('deliveryFee') ? (money(i.deliveryFee) || 0) : (p.deliveryFee || 0);
  o.deliveryNote = S(i.deliveryNote, 120, p.deliveryNote || '');
  o.orderIntro = S(i.orderIntro, 120, p.orderIntro || '');
  o.theme = pick(i.theme, ['light', 'dark'], p.theme || 'light');
  o.accent = HEX(i.accent, p.accent || br.accent);
  o.accent2 = HEX(i.accent2, p.accent2 || br.accent2);
  const prevLayout = legacy && p.layout === 'list' ? 'cards' : p.layout;
  const inLayout = !i.v && legacy && i.layout === 'list' ? 'cards' : i.layout;
  o.layout = pick(inLayout, LAYOUTS, pick(prevLayout, LAYOUTS, 'cards'));
  // Estado del día: local cerrado + banner de promo relámpago (con cuenta regresiva opcional)
  o.closed = BOOL(i.closed, !!p.closed);
  o.closedMsg = S(i.closedMsg, 160, p.closedMsg || '');
  o.bannerOn = BOOL(i.bannerOn, !!p.bannerOn);
  o.bannerText = S(i.bannerText, 120, p.bannerText || '');
  o.bannerEnds = has('bannerEnds') ? isoOrEmpty(i.bannerEnds) : (p.bannerEnds || '');
  if (Array.isArray(i.sections)) {
    const seenS = new Set(), seenI = new Set();
    let total = 0;
    o.sections = i.sections.slice(0, LIMITS.sections).map((s) => {
      s = s && typeof s === 'object' ? s : {};
      let id = S(s.id, 24).replace(/[^\w-]/g, '') || 's' + rid();
      while (seenS.has(id)) id += 'x';
      seenS.add(id);
      const items = [];
      for (const it of Array.isArray(s.items) ? s.items : []) {
        if (total >= LIMITS.items) break;
        items.push(cleanItem(it, cid, seenI)); total++;
      }
      return { id, name: S(s.name, 40) || 'Sección', items };
    });
  } else o.sections = (p.sections || []).map((s) => ({ ...s, items: (s.items || []).map((it) => cleanItem(it, cid, new Set())) }));
  return o;
}

function blobUrls(c) {
  const u = [];
  ((c && c.sections) || []).forEach((s) => (s.items || []).forEach((it) => { if (it.image) u.push(it.image); }));
  return u;
}
function stripFiles(c) {
  ((c && c.sections) || []).forEach((s) => (s.items || []).forEach((it) => { it.image = ''; }));
  return c;
}
const countItems = (c) => ((c && c.sections) || []).reduce((n, s) => n + (s.items || []).length, 0);

module.exports = { MODES, TPLS, TEMPLATES, LAYOUTS, LIMITS, SUGGEST, MODE_TEXT, BRAND, tplPreset, defaultCatalog, sanitizeCatalog, blobUrls, stripFiles, countItems };
