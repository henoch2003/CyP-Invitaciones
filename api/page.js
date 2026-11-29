// Entrega el perfil de cada cliente en /p/<link> (y la portada del sitio en /).
// El HTML sale ya armado desde el servidor (carga rápido al tocar la tarjeta NFC) y trae las etiquetas para que WhatsApp muestre foto y título.
const fs = require('fs');
const path = require('path');
const profiles = require('../lib/profiles');
const TPL = require('../lib/templates');
const A = require('../lib/auth');
const { esc } = require('../lib/util');

const T = {};
function file(name) {
  if (!T[name]) T[name] = fs.readFileSync(path.join(__dirname, '..', 'lib', 'templates', 'pages', name + '.html'), 'utf8');
  return T[name];
}
function html(res, status, body, cache) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', cache || 'no-store');
  res.status(status).send(body);
}
function message(res, status, title, msg) {
  html(res, status, file('message').replace(/%%TITLE%%/g, esc(title)).replace('%%MSG%%', esc(msg)));
}

module.exports = async (req, res) => {
  const url = new URL(req.url, 'http://x');
  let slug = (url.searchParams.get('slug') || '').toLowerCase();
  const wantPreview = url.searchParams.get('preview') === '1';
  if (!slug && process.env.HOME_PROFILE) slug = String(process.env.HOME_PROFILE).toLowerCase();
  if (!slug) return html(res, 200, file('landing'), 'public, max-age=300');
  try {
    const card = await profiles.getCardBySlug(slug);
    if (!card) return message(res, 404, 'No encontramos este perfil', 'Revisa que el link esté completo o pide uno nuevo.');
    const st = profiles.effectiveStatus(card);
    const s = A.session(req);
    const owner = !!s && (s.role === 'super' || s.uid === card.ownerId);
    const preview = wantPreview && owner;
    if (st !== 'published' && !preview) {
      if (st === 'draft') return message(res, 404, 'Muy pronto', 'Este perfil todavía no está publicado.');
      return message(res, 410, 'Perfil no disponible', 'Este perfil ya terminó su vigencia.');
    }
    if (!preview) await profiles.addView(card.id);

    const d = card.data, tpl = TPL.get(d.tplId);
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const origin = 'https://' + host;
    const sh = d.share || {};
    const title = sh.title || [d.name, d.role].filter(Boolean).join(' · ') || 'Perfil profesional';
    const desc = sh.description || d.bio || '';
    const img = sh.imageUrl || d.avatar || d.cover || '';
    const meta = [
      `<title>${esc(title)}</title>`,
      desc ? `<meta name="description" content="${esc(desc)}">` : '',
      `<meta property="og:type" content="profile"><meta property="og:locale" content="es_ES">`,
      `<meta property="og:title" content="${esc(title)}">` + (desc ? `<meta property="og:description" content="${esc(desc)}">` : ''),
      `<meta property="og:url" content="${esc(origin + '/p/' + card.slug)}">`,
      img ? `<meta property="og:image" content="${esc(img)}"><meta property="og:image:alt" content="${esc(title)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(img)}">` : '<meta name="twitter:card" content="summary">',
      `<meta name="twitter:title" content="${esc(title)}">`,
      preview ? '<meta name="robots" content="noindex,nofollow">' : '',
    ].join('\n');

    // En la vista previa del panel, el contenido se actualiza en vivo con lo que el cliente va escribiendo
    const live = preview
      ? `<script src="/api/tpl/${esc(tpl.meta.id)}.js"></script><script>window.addEventListener('message',function(e){if(e.origin!==location.origin)return;var m=e.data;if(m&&m.type==='data'){document.getElementById('app').innerHTML=window.PROFILE_TPL.render(m.data);}});parent.postMessage({type:'ready'},location.origin);</script>`
      : '';
    const doc = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="${esc(tpl.meta.themeColor)}">
${meta}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${esc(tpl.meta.fontsHref)}">
<style>${tpl.css}</style></head><body><div id="app">${tpl.render(d)}</div>${live}</body></html>`;
    html(res, 200, doc);
  } catch (e) {
    console.error(e);
    message(res, 500, 'Algo salió mal', 'No pudimos cargar el perfil. Intenta de nuevo en un momento.');
  }
};
