// Módulo Reservas: configuración (locales, profesionales, servicios, horarios) y cálculo de horas libres.
// Las reservas se guardan por fecha y le llegan al negocio por WhatsApp.
const { S } = require('./defaults');

const LIMITS = { locals: 8, pros: 20, services: 30, closed: 60 };
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_NAME = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const img = (v) => (/^https:\/\/[^/"'\s]+\.blob\.vercel-storage\.com\/[^"'\s<>()]+$/.test(v || '') ? v : '');
const blobUrls = (c) => [...((c && c.pros) || []), ...((c && c.services) || [])].map((x) => x.photo).filter(Boolean);
const rid = () => Math.random().toString(36).slice(2, 8);
const idOf = (v) => { const s = String(v || '').replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 12); return s || rid(); };
const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const hhmm = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
const hexc = (v, d) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : d);

function defaultConfig() {
  const week = {}; for (let i = 0; i < 7; i++) week[i] = i === 0 ? null : { open: '09:00', close: i === 6 ? '18:00' : '20:00' };
  return {
    title: 'Reservar cita', subtitle: 'Elige local, barbero, fecha y hora', whatsapp: '', proLabel: 'Barbero', color: '#F26A1B', color2: '#121A2E', theme: 'dark',
    slot: 30, daysAhead: 30, minNotice: 60, tz: -5, intro: 'Hola, quiero reservar una cita.',
    locals: [{ id: 'l1', name: 'Local principal', address: '' }], pros: [{ id: 'p1', name: '', localIds: [] }], services: [], hours: week, closedDates: [],
  };
}

function sanitizeConfig(i, prev) {
  i = i && typeof i === 'object' ? i : {}; const p = prev || defaultConfig(), o = {};
  o.title = S(i.title, 60, p.title); o.subtitle = S(i.subtitle, 120, p.subtitle);
  o.whatsapp = String(i.whatsapp !== undefined ? i.whatsapp : p.whatsapp || '').replace(/\D/g, '').slice(0, 15);
  o.proLabel = S(i.proLabel, 24, p.proLabel || 'Profesional'); o.intro = S(i.intro, 160, p.intro);
  o.color = hexc(i.color, p.color || '#F26A1B'); o.color2 = hexc(i.color2, p.color2 || '#121A2E'); o.theme = i.theme === 'light' ? 'light' : i.theme === 'dark' ? 'dark' : (p.theme || 'dark');
  const slot = parseInt(i.slot, 10); o.slot = [15, 20, 30, 45, 60].includes(slot) ? slot : p.slot || 30;
  const da = parseInt(i.daysAhead, 10); o.daysAhead = Number.isFinite(da) ? Math.min(90, Math.max(1, da)) : p.daysAhead || 30;
  const mn = parseInt(i.minNotice, 10); o.minNotice = Number.isFinite(mn) ? Math.min(1440, Math.max(0, mn)) : p.minNotice || 0;
  const tz = parseInt(i.tz, 10); o.tz = Number.isFinite(tz) ? Math.min(14, Math.max(-12, tz)) : p.tz === undefined ? -5 : p.tz;
  const seen = new Set(), uid = (v) => { let x = idOf(v); while (seen.has(x)) x = rid(); seen.add(x); return x; };
  o.locals = (Array.isArray(i.locals) ? i.locals : p.locals).slice(0, LIMITS.locals).map((l) => ({ id: uid(l && l.id), name: S(l && l.name, 60), address: S(l && l.address, 120) })).filter((l) => l.name);
  const lids = new Set(o.locals.map((l) => l.id));
  o.pros = (Array.isArray(i.pros) ? i.pros : p.pros).slice(0, LIMITS.pros).map((r) => ({ id: uid(r && r.id), name: S(r && r.name, 50), role: S(r && r.role, 40), photo: img(r && r.photo), localIds: (Array.isArray(r && r.localIds) ? r.localIds : []).filter((x) => lids.has(x)) })).filter((r) => r.name);
  o.services = (Array.isArray(i.services) ? i.services : p.services).slice(0, LIMITS.services).map((s) => ({ id: uid(s && s.id), name: S(s && s.name, 60), minutes: Math.min(480, Math.max(0, parseInt(s && s.minutes, 10) || 0)) || o.slot, price: S(s && s.price, 20), desc: S(s && s.desc, 80), caption: S(s && s.caption, 50), photo: img(s && s.photo) })).filter((s) => s.name);
  o.hours = {}; const ih = i.hours && typeof i.hours === 'object' ? i.hours : p.hours;
  for (let d = 0; d < 7; d++) { const h = ih[d]; o.hours[d] = h && HHMM.test(h.open) && HHMM.test(h.close) && mins(h.open) < mins(h.close) ? { open: h.open, close: h.close } : null; }
  o.closedDates = [...new Set((Array.isArray(i.closedDates) ? i.closedDates : p.closedDates || []).filter((d) => DATE.test(d)))].sort().slice(0, LIMITS.closed);
  return o;
}

// Fecha y minuto actuales en la zona horaria del negocio
function nowLocal(cfg, now) {
  const t = new Date((now || Date.now()) + (cfg.tz || 0) * 3600000);
  return { date: t.toISOString().slice(0, 10), min: t.getUTCHours() * 60 + t.getUTCMinutes() };
}
const addDays = (date, n) => new Date(Date.parse(date + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const dow = (date) => new Date(date + 'T00:00:00Z').getUTCDay();

// ¿Se puede reservar ese día? (dentro del rango, no cerrado, con horario)
function dayOpen(cfg, date, now) {
  if (!DATE.test(date)) return false;
  const n = nowLocal(cfg, now);
  if (date < n.date || date > addDays(n.date, cfg.daysAhead)) return false;
  return !!cfg.hours[dow(date)] && !cfg.closedDates.includes(date);
}

// taken: { "proId|HH:MM": minutosOcupados } de ese día
function busy(taken, proId, slot) {
  const set = new Set();
  Object.keys(taken || {}).forEach((k) => { const [pid, t] = k.split('|'); if (pid !== proId) return; const len = Math.max(1, Math.ceil((+taken[k] || slot) / slot)); for (let j = 0; j < len; j++) set.add(mins(t) + j * slot); });
  return set;
}

function freeSlots(cfg, date, proId, minutes, taken, now) {
  if (!dayOpen(cfg, date, now)) return [];
  const h = cfg.hours[dow(date)], n = nowLocal(cfg, now), b = busy(taken, proId, cfg.slot), need = Math.max(1, Math.ceil((minutes || cfg.slot) / cfg.slot)), out = [];
  for (let t = mins(h.open); t + need * cfg.slot <= mins(h.close); t += cfg.slot) {
    if (date === n.date && t < n.min + cfg.minNotice) continue;
    let ok = true; for (let j = 0; j < need; j++) if (b.has(t + j * cfg.slot)) { ok = false; break; }
    if (ok) out.push(hhmm(t));
  }
  return out;
}

const publicView = (cfg) => ({ title: cfg.title, subtitle: cfg.subtitle, proLabel: cfg.proLabel, color: cfg.color, color2: cfg.color2, wa: cfg.whatsapp, theme: cfg.theme, slot: cfg.slot, daysAhead: cfg.daysAhead, tz: cfg.tz, locals: cfg.locals, pros: cfg.pros, services: cfg.services, hours: cfg.hours, closedDates: cfg.closedDates, hasWa: !!cfg.whatsapp });
const ready = (cfg) => !!(cfg && cfg.whatsapp && cfg.locals.length && cfg.pros.length);

module.exports = { blobUrls, LIMITS, DAY_NAME, DATE, HHMM, defaultConfig, sanitizeConfig, nowLocal, addDays, dow, dayOpen, freeSlots, publicView, ready, mins, hhmm };
