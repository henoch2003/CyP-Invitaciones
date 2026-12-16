// Módulo Catálogo de servicios: secciones con fichas (nombre, descripción, foto, precio opcional) y botón "Consultar" por WhatsApp.
const { S } = require('./defaults');

const ICONS = ['tijera', 'mano', 'estrella', 'corazon', 'corona', 'destello', 'gota', 'flor', 'regalo', 'etiqueta', 'bolsa'];
const LIMITS = { sections: 20, items: 40, total: 300 };
const img = (v) => (/^https:\/\/[^/"'\s]+\.blob\.vercel-storage\.com\/[^"'\s<>()]+$/.test(v || '') ? v : '');
const hexc = (v, d) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : d);
const rid = () => Math.random().toString(36).slice(2, 8);
const idOf = (v) => { const s = String(v || '').replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 12); return s || rid(); };
const blobUrls = (c) => ((c && c.sections) || []).flatMap((s) => s.items.map((x) => x.photo)).filter(Boolean);

function defaultConfig() {
  return {
    title: 'Catálogo virtual', intro: 'Elige lo que te guste y toca Consultar. Se abre WhatsApp con el mensaje ya escrito.', whatsapp: '', button: 'Consultar',
    msg: 'Hola, quiero información sobre {item} ({section}) en {negocio}.', theme: 'light', accent: '#a2771a',
    sections: [{ id: 's1', chip: '', title: '', sub: '', icon: 'estrella', items: [] }],
  };
}

function sanitizeConfig(i, prev) {
  i = i && typeof i === 'object' ? i : {}; const p = prev || defaultConfig(), o = {};
  o.title = S(i.title, 60, p.title); o.intro = S(i.intro, 200, p.intro); o.button = S(i.button, 20, p.button || 'Consultar') || 'Consultar';
  o.whatsapp = String(i.whatsapp !== undefined ? i.whatsapp : p.whatsapp || '').replace(/\D/g, '').slice(0, 15);
  o.msg = S(i.msg, 200, p.msg) || defaultConfig().msg;
  o.theme = i.theme === 'dark' ? 'dark' : i.theme === 'light' ? 'light' : (p.theme || 'light'); o.accent = hexc(i.accent, p.accent || '#a2771a');
  const seen = new Set(), uid = (v) => { let x = idOf(v); while (seen.has(x)) x = rid(); seen.add(x); return x; };
  let total = 0;
  o.sections = (Array.isArray(i.sections) ? i.sections : p.sections).slice(0, LIMITS.sections).map((s) => {
    s = s || {}; const title = S(s.title, 60), chip = S(s.chip, 24) || title.slice(0, 24);
    const items = (Array.isArray(s.items) ? s.items : []).slice(0, LIMITS.items).map((x) => ({ id: uid(x && x.id), name: S(x && x.name, 70), desc: S(x && x.desc, 220), price: S(x && x.price, 20), photo: img(x && x.photo) })).filter((x) => x.name).filter(() => ++total <= LIMITS.total);
    return { id: uid(s.id), chip, title, sub: S(s.sub, 70), icon: ICONS.includes(s.icon) ? s.icon : 'estrella', items };
  }).filter((s) => s.title || s.items.length);
  if (!o.sections.length) o.sections = defaultConfig().sections;
  return o;
}

const publicView = (c) => ({ title: c.title, intro: c.intro, button: c.button, wa: c.whatsapp, msg: c.msg, theme: c.theme, accent: c.accent, sections: c.sections.filter((s) => s.items.length) });
const countItems = (c) => (c ? c.sections.reduce((n, s) => n + s.items.length, 0) : 0);
const ready = (c) => !!(c && c.whatsapp && countItems(c) > 0);

module.exports = { ICONS, LIMITS, blobUrls, defaultConfig, sanitizeConfig, publicView, countItems, ready };
