// Piezas compartidas por las plantillas nuevas (iconos y utilidades). Funciona en el servidor y en el navegador.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PFX = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  // ---------- Iconos ----------
  var LI = 'M4.5 3A2 2 0 1 0 4.5 7 2 2 0 0 0 4.5 3zM3 9h3v12H3zM9 9h2.9v1.7h.1c.4-.8 1.4-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.3V21h-3v-6.2c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H9z';
  var ICON = {
    linkedin: { f: 1, d: '<path d="' + LI + '"/>' },
    whatsapp: { d: '<path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z"/><path d="M9 8.5c.2 2.6 3.4 5.8 6 6l1.3-1.3-2-1-1 .7c-.8-.4-1.8-1.4-2.2-2.2l.7-1-1-2L9 8.5z" fill="currentColor" stroke="none"/>' },
    instagram: { d: '<rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/>' },
    mail: { d: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/>' },
    facebook: { d: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>' },
    tiktok: { d: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 4c.4 2.3 2 3.8 4.5 4"/>' },
    youtube: { d: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor"/>' },
    x: { d: '<path d="M5 5l14 14M19 5L5 19"/>' },
    telegram: { d: '<path d="M21 4L3 11l6 2.2L11 20l3-4.5 4.5 3.3L21 4z"/>' },
    github: { d: '<path d="M9 19c-4 1.2-4-2-6-2.5m12 4.5v-3a2.6 2.6 0 0 0-.7-2c2.8-.3 5.7-1.4 5.7-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 3 5.8 3.3 5.8 3.3a4.5 4.5 0 0 0-.1 3.3 4.8 4.8 0 0 0-1.3 3.3c0 4.8 2.9 5.9 5.7 6.2a2.6 2.6 0 0 0-.7 2v3"/>' },
    web: { d: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' },
    phone: { d: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>' },
    download: { d: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>' },
    location: { d: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>' },
    calendar: { d: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>' },
    menu: { d: '<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.2-3.5 3.8-3.5 7 0 2 .9 3.2 3.5 3.5"/>' },
    bag: { d: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>' },
    star: { d: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5z"/>' },
  };
  var COLOR = { linkedin: '#0A66C2', whatsapp: '#35C277', instagram: '#E1306C', mail: '#E08A4F', facebook: '#4F8EF7', tiktok: '#E8E8E8', youtube: '#FF5A5A', x: '#EAF0F5', telegram: '#3BA9E0', github: '#EAF0F5', web: '#4FB3BF', phone: '#4FB3BF', download: '#E0B02A', location: '#4FB3BF', calendar: '#E0B02A', menu: '#E0B02A', bag: '#E0B02A', star: '#E0B02A' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function svg(name, cls) {
    var i = ICON[name] || ICON.web;
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" ' + (i.f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"') + '>' + i.d + '</svg>';
  }
  function cssUrl(u) { return u ? "url('" + String(u).replace(/['"()\\\s]/g, encodeURIComponent) + "')" : ''; }

  // Dirección final de un botón según su tipo
  function href(it) {
    var t = it.type || 'link';
    if (t === 'whatsapp') return it.phone ? 'https://wa.me/' + String(it.phone).replace(/\D/g, '') + (it.msg ? '?text=' + encodeURIComponent(it.msg) : '') : '';
    if (t === 'email') return it.email ? 'mailto:' + it.email : '';
    if (t === 'phone') return it.tel ? 'tel:' + it.tel : '';
    if (t === 'file') return it.file || '';
    return it.url || '';
  }
  function ext(h) { return /^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : ''; }


  function rgb(h) { h = String(h).replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) || 0; }).join(','); }
  function onColor(h, dark, light) { var c = rgb(h).split(','); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) > 150 ? (dark || '#1A1405') : (light || '#ffffff'); }
  function hex(v, d) { return /^#[0-9a-f]{6}$/i.test(v || '') ? v : d; }
  function initials(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase(); }
  function footer(f, cls) {
    f = f || {}; if (!f.text && !f.linkText) return '';
    return '<p class="' + (cls || 'foot') + '">' + esc(f.text || '') + (f.linkText ? ' ' + (f.linkUrl ? '<a href="' + esc(f.linkUrl) + '" target="_blank" rel="noopener">' + esc(f.linkText) + '</a>' : esc(f.linkText)) : '') + '</p>';
  }
  return { ICON: ICON, COLOR: COLOR, esc: esc, svg: svg, cssUrl: cssUrl, href: href, ext: ext, rgb: rgb, onColor: onColor, hex: hex, initials: initials, footer: footer, GO: '<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>' };
});
