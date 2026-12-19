// Carta pública: dibuja el catálogo, maneja favoritos, carrito y arma el pedido para WhatsApp.
// Los datos vienen incrustados en la página (#cdata). En la vista previa del panel se actualizan por postMessage.
(function () {
  'use strict';
  var RAW;
  try { RAW = JSON.parse(document.getElementById('cdata').textContent); } catch (e) { return; }
  var S = {
    cat: RAW.catalog, brand: RAW.brand, preview: !!RAW.preview,
    q: '', f: 'all', cart: [], favs: [], last: null, sel: {}, sheet: null, view: '',
    form: { name: '', mode: 'delivery', addr: '', ref: '', note: '', date: '', time: '', pro: '' },
  };
  var app = document.getElementById('app');
  var LS = 'carta:' + (S.brand.slug || 'x');
  var lastFocus = null, tick = null;
  var SPICES = [['Sin picante', '🌿'], ['Picante suave', '🌶️'], ['Bien picante', '🔥']];
  var DEF_SP = 'Picante suave';

  // ---------- Utilidades ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return (S.cat.currency || 'S/') + ' ' + (Number(n) || 0).toFixed(2); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } return null; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  var ICON = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    bike: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9L8 6H5M13 13h4"/>',
    shop: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a3 3 0 0 0 5.3 1.9A3 3 0 0 0 14.7 10.9 3 3 0 0 0 20 9"/>',
    wa: '<path d="M3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z"/><path d="M9 8.5c.2 2.6 3.4 5.8 6 6l1.3-1.3-2-1-1 .7c-.8-.4-1.8-1.4-2.2-2.2l.7-1-1-2L9 8.5z" fill="currentColor" stroke="none"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    redo: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    scissors: '<circle cx="6" cy="6.5" r="2.6"/><circle cx="6" cy="17.5" r="2.6"/><path d="M8 8l12 9M8 16L20 7"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c3-5 6-8 10-10"/>',
    location: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; }

  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function lum(r) { return 0.299 * r[0] + 0.587 * r[1] + 0.114 * r[2]; }
  function theme() {
    var c = S.cat, root = document.documentElement, st = root.style, dark = c.theme === 'dark';
    var ha = /^#[0-9a-f]{6}$/i.test(c.accent) ? c.accent : '#e65127', hb = /^#[0-9a-f]{6}$/i.test(c.accent2) ? c.accent2 : '#0a2239';
    var ra = rgb(ha), rb = rgb(hb);
    root.setAttribute('data-theme', dark ? 'dark' : 'light'); root.setAttribute('data-tpl', tpl()); loadFont(tpl());
    st.setProperty('--accent', ha); st.setProperty('--accent-rgb', ra.join(', ')); st.setProperty('--on-accent', lum(ra) > 175 ? '#17181c' : '#ffffff');
    // "Marca" = color oscuro de apoyo (azul marino en la carta de referencia). En modo oscuro se usa el color principal.
    var useAcc = dark && tpl() === 'classic'; // en barbería/spa oscuras la "marca" sigue siendo el color de apoyo
    var hc = useAcc ? ha : hb, rc = useAcc ? ra : rb;
    st.setProperty('--brand', hc); st.setProperty('--brand-rgb', rc.join(', ')); st.setProperty('--on-brand', lum(rc) > 175 ? '#17181c' : '#ffffff');
    if (dark) st.removeProperty('--ink'); else st.setProperty('--ink', lum(rb) > 150 ? '#17181c' : hb);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', dark ? (tpl() === 'barber' ? '#0d0d0e' : '#0b1624') : (tpl() === 'spa' ? '#f6f1ea' : '#fffbf5'));
  }

  // ---------- Textos según el tipo de negocio ----------
  function svc() { return S.cat.mode === 'service'; }
  function TX() {
    return svc()
      ? { add: 'Reservar', in: 'en reserva', bar: 'Ver mi reserva', cart: 'Tu reserva', send: 'Reservar por WhatsApp', closed: 'Sin reservas por hoy', sold: 'No disponible', open: 'Reservas abiertas', det: 'Detalles', opt: 'Elige tu opción', again: 'Repetir mi última reserva', order: 'Reserva', empty: 'Tu reserva está vacía', emptyHint: 'Agrega los servicios que quieres reservar.' }
      : { add: 'Agregar al pedido', in: 'en pedido', bar: 'Ver mi pedido', cart: 'Tu pedido', send: 'Enviar por WhatsApp', closed: 'Cerrado por hoy', sold: 'Agotado por hoy', open: 'Abierto', det: 'Personalizar', opt: 'Elige tu presentación', again: 'Repetir en 1 toque', order: 'Pedido', empty: 'Tu pedido está vacío', emptyHint: 'Agrega productos de la ' + S.cat.title.toLowerCase() + '.' };
  }
  function tpl() { return S.cat.tpl === 'barber' || S.cat.tpl === 'spa' ? S.cat.tpl : 'classic'; }
  // "1 h 20 min", "45 min", "3 h" -> minutos (0 si no se entiende)
  function mins(t) {
    t = String(t || '').toLowerCase().replace(',', '.'); var m = 0, h = t.match(/(\d+(?:\.\d+)?)\s*(?:h\b|hr|hora)/), n = t.match(/(\d+)\s*(?:min|m\b)/);
    if (h) m += Math.round(parseFloat(h[1]) * 60); if (n) m += parseInt(n[1], 10); return m;
  }
  function fmtMin(m) { var h = Math.floor(m / 60), r = m % 60; return (h ? h + ' h' : '') + (h && r ? ' ' : '') + (r ? r + ' min' : ''); }
  var FONTS = { barber: 'Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700', spa: 'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@400;500;600' };
  function loadFont(t) {
    if (!FONTS[t] || document.getElementById('f-' + t)) return;
    var l = document.createElement('link'); l.id = 'f-' + t; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + FONTS[t] + '&display=swap'; document.head.appendChild(l);
  }

  // ---------- Datos ----------
  function find(id) { var s = S.cat.sections, i, j; for (i = 0; i < s.length; i++) for (j = 0; j < s[i].items.length; j++) if (s[i].items[j].id === id) return s[i].items[j]; return null; }
  function hasV(it) { return it.variants && it.variants.length; }
  function curVi(it) { var v = S.sel[it.id] || 0; return hasV(it) && v < it.variants.length ? v : 0; }
  function unit(it, vi) { return hasV(it) ? ((it.variants[vi] || it.variants[0]).price || 0) : (it.price || 0); }
  function cartOn() { return S.cat.cart !== false; }
  function closed() { return !!S.cat.closed; }
  function canOrder() { return cartOn() && !closed(); }
  function lines() {
    return S.cart.map(function (l, i) {
      var it = find(l.id); if (!it) return null;
      return { i: i, it: it, vi: l.vi, qty: l.qty, note: l.note, sp: l.sp || '', price: unit(it, l.vi), vn: hasV(it) ? (it.variants[l.vi] || it.variants[0]).name : '' };
    }).filter(Boolean);
  }
  function count() { return lines().reduce(function (n, l) { return n + l.qty; }, 0); }
  function sub() { return lines().reduce(function (n, l) { return n + l.qty * l.price; }, 0); }
  function fee() { return S.form.mode === 'delivery' && S.cat.delivery ? (S.cat.deliveryFee || 0) : 0; }
  function qtyOf(id) { return S.cart.reduce(function (n, l) { return n + (l.id === id ? l.qty : 0); }, 0); }
  function qtyVar(id, vi) { return S.cart.reduce(function (n, l) { return n + (l.id === id && l.vi === vi ? l.qty : 0); }, 0); }
  function room(it) { return it.stock != null ? Math.max(0, it.stock - qtyOf(it.id)) : 99; }
  function saveCart() { store(LS, { cart: S.cart, form: S.form, favs: S.favs, last: S.last }); }
  function cleanCart() {
    S.cart = S.cart.filter(function (l) { var it = find(l.id); return it && !it.soldOut; });
    S.cart.forEach(function (l) {
      var it = find(l.id);
      if (!hasV(it) || l.vi >= it.variants.length) l.vi = 0;
      if (!it.spice) l.sp = ''; else if (!l.sp) l.sp = DEF_SP;
      if (it.stock != null) l.qty = Math.min(l.qty, it.stock);
    });
    S.cart = S.cart.filter(function (l) { return l.qty > 0; });
    S.favs = S.favs.filter(function (id) { return find(id); });
  }
  function bannerOn() {
    var c = S.cat; if (!c.bannerOn || !c.bannerText) return false;
    return !c.bannerEnds || Date.parse(c.bannerEnds) > Date.now();
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function cd() {
    var ms = Date.parse(S.cat.bannerEnds) - Date.now(); if (!(ms > 0)) return '';
    var s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600);
    return (d ? d + 'd ' : '') + pad(h) + ':' + pad(Math.floor((s % 3600) / 60)) + ':' + pad(s % 60);
  }

  // ---------- Dibujo de la página ----------
  function inlineVariants() { return S.cat.layout === 'cards'; }
  function priceHtml(it, vi) {
    if (hasV(it) && !(inlineVariants() && vi != null)) { var m = Math.min.apply(null, it.variants.map(function (v) { return v.price; })); return '<span class="price"><small>Desde</small>' + money(m) + '</span>'; }
    if (hasV(it)) return '<span class="price">' + money(unit(it, vi)) + '</span>';
    return it.price == null ? '' : '<span class="price">' + money(it.price) + '</span>';
  }
  function badges(it, max) {
    if (it.soldOut) return '<span class="b red">' + TX().sold + '</span>';
    var a = [];
    if (it.tag) a.push('<span class="b navy">' + esc(it.tag) + '</span>');
    if (it.stock != null && it.stock <= 12) a.push('<span class="b red pulse">⏳ ' + (it.stock === 1 ? '¡Última porción!' : '¡Solo quedan ' + it.stock + '!') + '</span>');
    if (it.featured) a.push('<span class="b gold">🔥 Destacado</span>');
    if (it.preorder) a.push('<span class="b navy">📅 ' + it.preorder + (it.preorder === 1 ? ' día antes' : ' días antes') + '</span>');
    return a.slice(0, max || 9).join('');
  }
  function actionHtml(it, vi) {
    if (it.soldOut) return '<button class="cbtn off" type="button" disabled>' + TX().sold + '</button>';
    if (!cartOn()) return '';
    if (closed()) return '<button class="cbtn off" type="button" disabled>' + TX().closed + '</button>';
    var n = qtyVar(it.id, vi), open = !inlineVariants() && hasV(it);
    if (!n || open) {
      var total = qtyOf(it.id);
      return '<button class="cbtn add" type="button" data-act="add" data-id="' + esc(it.id) + '">' + ic('plus') + (open ? (total ? total + ' ' + TX().in : 'Elegir opción') : (svc() ? 'Reservar' : inlineVariants() ? 'Agregar al pedido' : 'Agregar')) + '</button>';
    }
    return '<div class="step" role="group" aria-label="Cantidad de ' + esc(it.name) + '"><button type="button" data-act="cminus" data-id="' + esc(it.id) + '" aria-label="Quitar uno">' + ic('minus') + '</button><b>' + n + ' ' + TX().in + '</b><button type="button" class="pl" data-act="add" data-id="' + esc(it.id) + '" aria-label="Agregar uno más">' + ic('plus') + '</button></div>';
  }
  function card(it) {
    var vi = curVi(it), img = it.image, fav = S.favs.indexOf(it.id) >= 0, inl = inlineVariants();
    var media = '<div class="c-media" data-act="open" data-id="' + esc(it.id) + '">' +
      (img ? '<img src="' + esc(img) + '" alt="' + esc(it.name) + '" loading="lazy" decoding="async">' : '<div class="ph" aria-hidden="true">' + (tpl() === 'barber' ? ic('scissors') : tpl() === 'spa' ? ic('leaf') : '<span>' + esc((it.name || '?').charAt(0).toUpperCase()) + '</span>') + '</div>') +
      '<div class="c-badges">' + badges(it, S.cat.layout === 'grid' ? 2 : 9) + '</div>' +
      '<button class="fav" type="button" data-act="fav" data-id="' + esc(it.id) + '" aria-pressed="' + fav + '" aria-label="' + (fav ? 'Quitar de favoritos' : 'Guardar en favoritos') + '">' + ic('heart') + '</button>' +
      '<div class="c-low">' + (it.serves && !svc() ? '<span class="serves">' + esc(it.serves) + '</span>' : '<span></span>') +
      (canOrder() && !it.soldOut ? '<button class="pers" type="button" data-act="open" data-id="' + esc(it.id) + '">' + ic(svc() ? 'cal' : 'sliders') + TX().det + '</button>' : '') + '</div></div>';
    var meta = '';
    if (svc()) { // en servicios la duración y las etiquetas van junto al nombre, no sobre la foto
      var mc = [];
      if (it.serves) mc.push('<span class="dur">' + ic('clock') + esc(it.serves) + '</span>');
      if (it.soldOut) mc.push('<span class="b red">' + TX().sold + '</span>');
      else { if (it.tag) mc.push('<span class="b tg">' + esc(it.tag) + '</span>'); if (it.featured) mc.push('<span class="b tg2">★ Recomendado</span>'); }
      meta = mc.length ? '<div class="meta">' + mc.join('') + '</div>' : '';
    }
    var vars = '';
    if (inl && hasV(it) && !it.soldOut) {
      vars = '<div class="vars"><p class="lbl">Elige tu presentación:</p><div class="vgrid">' + it.variants.map(function (v, k) {
        var n = qtyVar(it.id, k);
        return '<button type="button" class="vchip" data-act="pickv" data-id="' + esc(it.id) + '" data-v="' + k + '" aria-pressed="' + (k === vi) + '"><span>' + esc(v.name) + ' · ' + money(v.price) + '</span>' + (n ? '<i>' + n + '</i>' : '') + '</button>';
      }).join('') + '</div></div>';
    }
    return '<li data-card="' + esc(it.id) + '"><article class="card' + (it.soldOut ? ' is-sold' : '') + (img ? '' : ' noimg') + '">' + media +
      '<div class="c-body"><div class="c-top"><h3 class="c-name"><button type="button" data-act="open" data-id="' + esc(it.id) + '">' + esc(it.name) + '</button></h3>' + priceHtml(it, inl ? vi : null) + '</div>' +
      meta + (it.desc ? '<p class="c-desc">' + esc(it.desc) + '</p>' : '') + vars +
      '<div class="c-act">' + actionHtml(it, vi) + '</div></div></article></li>';
  }
  function visibleSections() {
    var q = S.q.trim().toLowerCase(), f = S.f;
    var secs = S.cat.sections.map(function (s) {
      var items = s.items.filter(function (it) {
        if (!it.name) return false;
        if (f === 'fav' && S.favs.indexOf(it.id) < 0) return false;
        return !q || (it.name + ' ' + it.desc + ' ' + it.tag + ' ' + s.name).toLowerCase().indexOf(q) >= 0;
      });
      return { id: s.id, name: s.name, items: items };
    }).filter(function (s) { return s.items.length && (f === 'all' || f === 'fav' || f === s.id); });
    return secs;
  }
  function secsHtml() {
    var v = visibleSections();
    if (!v.length) {
      var fav = S.f === 'fav' && !S.q;
      return '<div class="empty"><b>' + (fav ? 'Aún no tienes favoritos' : S.q ? 'No encontramos “' + esc(S.q) + '”' : 'Aún no hay productos') + '</b><p>' + (fav ? 'Toca el corazón de un plato para guardarlo aquí.' : S.q || S.f !== 'all' ? 'Prueba otra categoría o limpia el buscador.' : 'Vuelve en un momento.') + '</p>' +
        (S.q || S.f !== 'all' ? '<button class="cbtn add" type="button" data-act="reset" style="max-width:260px;margin:12px auto 0">Ver todo</button>' : '') + '</div>';
    }
    return v.map(function (s) {
      return '<section class="sec" id="sec-' + esc(s.id) + '"><h2>' + esc(S.f === 'fav' ? 'Mis favoritos' : s.name) + '<small>' + s.items.length + '</small></h2><ul class="list">' + s.items.map(card).join('') + '</ul></section>';
    }).join('');
  }
  function chipsRowHtml() {
    var all = [['all', 'Todos']].concat(S.cat.sections.filter(function (s) { return s.items.length; }).map(function (s) { return [s.id, s.name]; }));
    all.push(['fav', 'Favoritos']);
    return all.map(function (c) {
      var fav = c[0] === 'fav';
      return '<button type="button" class="cat" data-act="cat" data-id="' + esc(c[0]) + '" aria-pressed="' + (S.f === c[0]) + '">' + (fav ? ic('heart') : '') + esc(c[1]) + (fav && S.favs.length ? ' <i>' + S.favs.length + '</i>' : '') + '</button>';
    }).join('');
  }
  function infoHtml() {
    var c = S.cat, a = [];
    if (cartOn() && !svc()) {
      if (c.delivery) a.push('<li>' + ic('bike') + 'Delivery' + (c.deliveryFee ? ' ' + money(c.deliveryFee) : '') + '</li>');
      if (c.pickup) a.push('<li>' + ic('shop') + 'Recojo en local</li>');
    }
    if (c.deliveryNote) a.push('<li>' + (svc() ? ic('location') : '') + esc(c.deliveryNote) + '</li>');
    return a.length ? '<ul class="info">' + a.join('') + '</ul>' : '';
  }
  function statusHtml() {
    if (closed()) return '<span class="pill off"><i></i>' + TX().closed + '</span>';
    return cartOn() ? '<span class="pill on"><i></i>' + TX().open + '</span>' : '';
  }
  function bannerHtml() {
    if (closed()) return '<div class="notice" role="status"><b>🔒 ' + TX().closed + '</b><span>' + esc(S.cat.closedMsg || 'Volvemos pronto. Puedes ver ' + (svc() ? 'los servicios' : 'la ' + S.cat.title.toLowerCase()) + ', pero por ahora no recibimos ' + (svc() ? 'reservas' : 'pedidos') + '.') + '</span></div>';
    if (!bannerOn()) return '';
    var t = S.cat.bannerEnds ? cd() : '';
    return '<div class="promo" role="status"><span class="fl">⚡</span><b>' + esc(S.cat.bannerText) + '</b>' + (t ? '<span class="cd">Termina en <time id="bcd">' + t + '</time></span>' : '') + '</div>';
  }
  function lastHtml() {
    var l = S.last; if (!l || !canOrder() || S.preview) return '';
    var ls = (l.lines || []).map(function (x) { var it = find(x.id); return it && !it.soldOut ? { it: it, qty: x.qty } : null; }).filter(Boolean);
    if (!ls.length || count()) return '';
    var tot = ls.reduce(function (n, x) { return n + x.qty * unit(x.it, 0); }, 0);
    return '<div class="again"><div><p class="lbl">⚡ ' + (svc() ? 'Reserva exprés' : 'Pedido exprés') + '</p><p class="t">' + (svc() ? 'Tu última reserva: ' : 'Último pedido: ') + ls.map(function (x) { return x.qty + '× ' + esc(x.it.name); }).join(', ') + '</p></div><button type="button" class="cbtn add" data-act="again">' + ic('redo') + TX().again + '</button></div>';
  }
  function cartbarHtml() {
    var n = count();
    if (!canOrder() || !n) return '';
    return '<div class="cartbar" id="cartbar"><button type="button" data-act="cart"><span class="n">' + n + '</span><span class="l">' + TX().bar + '</span><span class="t">' + money(sub()) + '</span></button></div>';
  }
  function shell() {
    var c = S.cat, b = S.brand;
    app.className = 'm-' + (c.layout === 'grid' || c.layout === 'list' ? c.layout : 'cards') + (svc() ? ' svc' : '');
    app.innerHTML =
      '<header class="hero"><div class="wrap">' + (S.preview ? '' : '<a class="back" href="/p/' + esc(b.slug) + '">' + ic('back') + 'Tarjeta</a>') +
      '<div class="brand">' + (b.avatar ? '<img class="logo" src="' + esc(b.avatar) + '" alt="">' : '<div class="logo" aria-hidden="true">' + esc((b.name || '?').charAt(0).toUpperCase()) + '</div>') +
      '<div class="bt"><h1>' + esc(c.title) + '</h1><p class="by">' + esc(b.name) + '</p></div><span id="stat">' + statusHtml() + '</span></div>' +
      (c.welcome ? '<p class="welcome">' + esc(c.welcome) + '</p>' : '') + infoHtml() + '</div></header>' +
      '<div class="wrap top"><div id="bnr">' + bannerHtml() + '</div><div id="again">' + lastHtml() + '</div></div>' +
      '<div class="bar"><div class="wrap"><label class="search"><span class="sr">Buscar en ' + esc(c.title.toLowerCase()) + '</span>' + ic('search') + '<input id="q" type="search" placeholder="Buscar en ' + esc(c.title.toLowerCase()) + '…" autocomplete="off" enterkeyhint="search" value="' + esc(S.q) + '"></label>' +
      '<div class="cats" id="cats" role="group" aria-label="Categorías">' + chipsRowHtml() + '</div></div></div>' +
      '<main class="wrap" id="secs">' + secsHtml() + '</main>' +
      '<footer class="foot wrap">' + esc(b.name) + '</footer>' +
      '<div id="cartslot">' + cartbarHtml() + '</div><div id="layer"></div>';
    startTick();
  }
  function startTick() {
    clearInterval(tick); tick = null;
    if (!(S.cat.bannerOn && S.cat.bannerEnds && !closed())) return;
    tick = setInterval(function () {
      var el = $('#bcd');
      if (!bannerOn()) { clearInterval(tick); tick = null; $('#bnr').innerHTML = bannerHtml(); return; }
      if (el) el.textContent = cd();
    }, 1000);
  }
  function refreshList() { $('#secs').innerHTML = secsHtml(); $('#cats').innerHTML = chipsRowHtml(); }
  function refreshBar(bump) { $('#cartslot').innerHTML = cartbarHtml(); if (bump) { var b = $('#cartbar'); if (b) b.classList.add('pop'); } var ag = $('#again'); if (ag) ag.innerHTML = lastHtml(); }
  function redrawCard(id) {
    var it = find(id), li = document.querySelector('[data-card="' + id + '"]'); if (!it || !li) return;
    var focus = document.activeElement, act = focus && focus.getAttribute && focus.getAttribute('data-act'), v = focus && focus.getAttribute && focus.getAttribute('data-v');
    var t = document.createElement('div'); t.innerHTML = card(it); li.replaceWith(t.firstChild);
    if (act) { var n = document.querySelector('[data-card="' + id + '"] [data-act="' + act + '"]' + (v != null ? '[data-v="' + v + '"]' : '')); if (n && !n.disabled) n.focus({ preventScroll: true }); }
  }

  // ---------- Hojas (producto y pedido) ----------
  function openLayer(html, side) {
    lastFocus = document.activeElement;
    var tz = $('.toast'); if (tz) tz.remove();
    var l = $('#layer');
    l.innerHTML = '<div class="veil' + (side ? ' side' : '') + '" data-act="veil"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="dlgt">' + html + '</div></div>';
    document.documentElement.classList.add('lock');
    var f = $('.x', l) || $('button, input', l); if (f) f.focus({ preventScroll: true });
  }
  function closeLayer() {
    $('#layer').innerHTML = ''; document.documentElement.classList.remove('lock'); S.sheet = null; S.view = '';
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function sheetHtml() {
    var sh = S.sheet, it = find(sh.id); if (!it) return '';
    var price = unit(it, sh.vi), can = canOrder() && !it.soldOut, max = room(it);
    var h = '<div class="grab"></div><div class="sheet-in"><button class="x" type="button" data-act="close" aria-label="Cerrar">' + ic('close') + '</button><div class="sheet-scroll">' +
      (it.image ? '<img class="d-img" src="' + esc(it.image) + '" alt="' + esc(it.name) + '">' : '') +
      '<div class="d-body"><div class="d-bad">' + badges(it) + (it.serves ? '<span class="b soft">' + (svc() ? ic('clock') : '') + esc(it.serves) + '</span>' : '') + '</div>' +
      '<div class="d-top"><h3 id="dlgt">' + esc(it.name) + '</h3>' + (hasV(it) ? '<span class="price">' + money(price) + '</span>' : priceHtml(it)) + '</div>' + (it.desc ? '<p class="d-desc">' + esc(it.desc) + '</p>' : '') +
      (hasV(it) ? '<fieldset class="opts"><legend>' + TX().opt + '</legend>' + it.variants.map(function (v, i) { return '<label class="opt"><input type="radio" name="var" data-f="svar" value="' + i + '"' + (i === sh.vi ? ' checked' : '') + '><span>' + esc(v.name) + '</span><b>' + money(v.price) + '</b></label>'; }).join('') + '</fieldset>' : '') +
      (can && it.spice ? '<fieldset class="opts spice"><legend>Nivel de picante</legend><div class="sp">' + SPICES.map(function (s) { return '<label><input type="radio" name="sp" data-f="ssp" value="' + esc(s[0]) + '"' + (s[0] === sh.sp ? ' checked' : '') + '><span>' + s[1] + '<br>' + s[0] + '</span></label>'; }).join('') + '</div></fieldset>' : '') +
      (can ? '<label class="fld"><span>Indicaciones (opcional)</span><textarea data-f="snote" rows="2" maxlength="120" placeholder="' + (svc() ? 'Ej.: degradado bajo, piel sensible…' : 'Ej.: sin cebolla, bien cocido…') + '">' + esc(sh.note) + '</textarea></label>' : '') +
      (it.preorder && can ? '<p class="hint">📅 Se prepara por encargo, con ' + it.preorder + (it.preorder === 1 ? ' día' : ' días') + ' de anticipación. Elegirás la fecha al enviar el pedido.</p>' : '') +
      (it.soldOut ? '<p class="hint"><b>' + (svc() ? 'Este servicio no está disponible por ahora.' : 'Este producto está agotado por hoy.') + '</b></p>' : '') + (closed() && cartOn() && !it.soldOut ? '<p class="hint"><b>' + (svc() ? 'Hoy no tomamos reservas.' : 'Estamos cerrados por hoy.') + '</b> Por ahora no recibimos ' + (svc() ? 'reservas' : 'pedidos') + '.</p>' : '') + '</div></div>';
    if (can) {
      if (max <= 0) h += '<div class="sheet-foot"><button class="cbtn off grow" type="button" disabled>Ya tienes todo lo disponible en tu pedido</button></div>';
      else h += '<div class="sheet-foot"><div class="qty" role="group" aria-label="Cantidad"><button type="button" data-act="sq" data-d="-1" aria-label="Menos"' + (sh.qty <= 1 ? ' disabled' : '') + '>−</button><output aria-live="polite">' + sh.qty + '</output><button type="button" data-act="sq" data-d="1" aria-label="Más"' + (sh.qty >= max ? ' disabled' : '') + '>+</button></div>' +
        '<button class="cbtn add grow" type="button" data-act="sadd">' + (svc() ? 'Reservar' : 'Agregar') + ' · ' + money(price * sh.qty) + '</button></div>';
    }
    return h + '</div>';
  }
  function openSheet(id) {
    var it = find(id); if (!it) return;
    S.sheet = { id: id, vi: curVi(it), qty: 1, note: '', sp: it.spice ? DEF_SP : '' }; S.view = 'sheet';
    openLayer(sheetHtml());
  }
  function redrawSheet() {
    var sc = $('.sheet-scroll'), top = sc ? sc.scrollTop : 0, a = document.activeElement, act = a && a.getAttribute && a.getAttribute('data-act'), d = a && a.getAttribute && a.getAttribute('data-d');
    $('.sheet').innerHTML = sheetHtml();
    var n = $('.sheet-scroll'); if (n) n.scrollTop = top;
    var f = act ? $('.sheet [data-act="' + act + '"]' + (d ? '[data-d="' + d + '"]' : '')) : null; if (f && !f.disabled) f.focus({ preventScroll: true });
  }

  function add(id, vi, qty, note, sp) {
    var it = find(id); if (!it || it.soldOut || !canOrder()) return false;
    if (qty > room(it)) { toast('⏳ Solo quedan ' + it.stock + ' de ' + it.name + ' hoy'); return false; }
    sp = it.spice ? (sp || DEF_SP) : '';
    var l = S.cart.filter(function (x) { return x.id === id && x.vi === vi && x.note === (note || '') && x.sp === sp; })[0];
    if (l) l.qty = Math.min(99, l.qty + qty); else S.cart.push({ id: id, vi: vi, qty: qty, note: note || '', sp: sp });
    saveCart(); refreshBar(true); toast('Agregado: ' + it.name);
    return true;
  }
  function minus(id, vi) {
    for (var i = S.cart.length - 1; i >= 0; i--) {
      var l = S.cart[i];
      if (l.id === id && l.vi === vi) { l.qty--; if (l.qty < 1) S.cart.splice(i, 1); break; }
    }
    saveCart(); refreshBar();
  }

  // ---------- Pedido (ticket) ----------
  function needDate() { return svc() || maxPre() > 0; }
  function maxPre() { return lines().reduce(function (n, l) { return Math.max(n, l.it.preorder || 0); }, 0); }
  function isoDay(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function minDate() { var d = new Date(); d.setDate(d.getDate() + maxPre()); return isoDay(d); }
  function totalMin() { var t = 0, ok = true; lines().forEach(function (l) { var m = mins(l.it.serves); if (!m) ok = false; t += m * l.qty; }); return ok ? t : 0; }
  function cartHtml() {
    var ls = lines(), f = S.form, total = sub() + fee();
    var h = '<div class="sheet-in"><div class="grab"></div><div class="ticket-top"><h3 id="dlgt">' + TX().cart + '</h3><button class="x" type="button" data-act="close" aria-label="Cerrar">' + ic('close') + '</button></div><div class="sheet-scroll">';
    if (!ls.length) return h + '<div class="empty"><b>' + TX().empty + '</b><p>' + TX().emptyHint + '</p></div></div><div class="sheet-foot"><button class="cbtn add grow" type="button" data-act="close">Ver ' + esc(S.cat.title.toLowerCase()) + '</button></div></div>';
    h += '<ul class="lines">' + ls.map(function (l) {
      var extra = [l.vn, l.sp].filter(Boolean).join(' · ');
      return '<li class="line"><div><b>' + esc(l.it.name) + '</b>' + (extra ? '<div class="var">' + esc(extra) + '</div>' : '') + '</div><div class="lt">' + money(l.price * l.qty) + '</div>' +
        (l.note ? '<div class="note">“' + esc(l.note) + '”</div>' : '') +
        '<div class="ctl"><div class="qty sm"><button type="button" data-act="lq" data-i="' + l.i + '" data-d="-1" aria-label="Menos ' + esc(l.it.name) + '">−</button><output>' + l.qty + '</output><button type="button" data-act="lq" data-i="' + l.i + '" data-d="1" aria-label="Más ' + esc(l.it.name) + '"' + (room(l.it) <= 0 ? ' disabled' : '') + '>+</button></div><button class="rm" type="button" data-act="lrm" data-i="' + l.i + '">Quitar</button></div></li>';
    }).join('') + '</ul>';
    var c = S.cat, modes = [];
    if (c.delivery) modes.push(['delivery', 'Delivery']); if (c.pickup) modes.push(['pickup', 'Recojo en local']);
    h += '<div class="stub"><label class="fld" style="margin-top:0"><span>Tu nombre</span><input data-f="name" type="text" autocomplete="name" maxlength="60" value="' + esc(f.name) + '" placeholder="Nombre y apellido"></label>';
    if (modes.length > 1) h += '<fieldset class="fld" style="border:0;padding:0;margin:14px 0 0;min-width:0"><legend>¿Cómo lo recibes?</legend><div class="seg">' + modes.map(function (m) { return '<label><input type="radio" name="mode" data-f="mode" value="' + m[0] + '"' + (f.mode === m[0] ? ' checked' : '') + '><span>' + m[1] + '</span></label>'; }).join('') + '</div></fieldset>';
    if (f.mode === 'delivery' && c.delivery) h += '<label class="fld"><span>Dirección</span><input data-f="addr" type="text" autocomplete="street-address" maxlength="120" value="' + esc(f.addr) + '" placeholder="Calle, número, distrito"></label><label class="fld"><span>Referencia (opcional)</span><input data-f="ref" type="text" maxlength="80" value="' + esc(f.ref) + '" placeholder="Frente al parque, casa verde…"></label>';
    if (svc()) h += '<div class="two"><label class="fld"><span>📅 Día</span><input data-f="date" type="date" min="' + minDate() + '" value="' + esc(f.date) + '"></label><label class="fld"><span>🕒 Hora</span><input data-f="time" type="time" value="' + esc(f.time) + '"></label></div><label class="fld"><span>Con quién (opcional)</span><input data-f="pro" type="text" maxlength="60" value="' + esc(f.pro) + '" placeholder="Barbero o especialista de preferencia"></label>';
    else if (maxPre()) h += '<label class="fld"><span>📅 Fecha de entrega (hay platos por encargo)</span><input data-f="date" type="date" min="' + minDate() + '" value="' + esc(f.date) + '"></label><p class="hint" style="margin:6px 0 0">Mínimo ' + maxPre() + (maxPre() === 1 ? ' día' : ' días') + ' de anticipación.</p>';
    h += '<label class="fld"><span>' + (svc() ? 'Comentarios (opcional)' : 'Comentarios para el pedido (opcional)') + '</span><textarea data-f="note" rows="2" maxlength="160" placeholder="' + (svc() ? 'Ej.: llegaré 5 minutos antes' : 'Ej.: pago con Yape, cambio de S/ 100…') + '">' + esc(f.note) + '</textarea></label>' +
      '<div class="tot">' + (svc() && totalMin() ? '<div><span>Duración aproximada</span><span>' + fmtMin(totalMin()) + '</span></div>' : '') + '<div><span>Subtotal</span><span>' + money(sub()) + '</span></div>' + (fee() ? '<div><span>Delivery</span><span>' + money(fee()) + '</span></div>' : '') + '<div class="g"><span>Total</span><span>' + money(total) + '</span></div></div>' +
      '<p class="err" id="err" role="alert"></p>' + (!S.brand.wa ? '<p class="hint">Este negocio aún no configuró su WhatsApp. Puedes copiar el pedido y enviarlo por tu cuenta.</p>' : '<p class="hint">Se abrirá WhatsApp con tu ' + (svc() ? 'reserva' : 'pedido') + ' listo. Tú lo envías.</p>') + '</div></div>' +
      '<div class="sheet-foot"><button class="btn ghost" type="button" data-act="copy" aria-label="Copiar">' + ic('copy') + '</button><button class="btn wa grow" type="button" data-act="send"' + (S.brand.wa ? '' : ' disabled') + '>' + ic('wa') + TX().send + '</button></div></div>';
    return h;
  }
  function openCart() { S.view = 'cart'; openLayer(cartHtml(), true); }
  function redrawCart(focusSel) {
    var sc = $('.sheet-scroll'), top = sc ? sc.scrollTop : 0;
    $('.sheet').innerHTML = cartHtml();
    var n = $('.sheet-scroll'); if (n) n.scrollTop = top;
    var f = focusSel && $('.sheet ' + focusSel); if (f && !f.disabled) f.focus({ preventScroll: true }); else { var x = $('.sheet .x'); if (x && !f) x.focus({ preventScroll: true }); }
  }

  function orderText() {
    var c = S.cat, f = S.form, ls = lines(), t = [];
    t.push((c.orderIntro || (svc() ? 'Hola, quiero reservar una cita:' : 'Hola, quiero hacer este pedido:')) + ' *' + S.brand.name + '*', '');
    t.push('*Cliente:* ' + (f.name || '—'));
    if (svc()) {
      t.push('*Día:* ' + (f.date ? f.date.split('-').reverse().join('/') : '—') + (f.time ? ' a las ' + f.time : ''));
      if (f.pro) t.push('*Con:* ' + f.pro);
    } else {
      if (c.delivery && f.mode === 'delivery') t.push('*Entrega:* Delivery' + (f.addr ? ' – ' + f.addr : '') + (f.ref ? ' (' + f.ref + ')' : '')); else t.push('*Entrega:* Recojo en local');
      if (maxPre() && f.date) t.push('*Para el día:* ' + f.date.split('-').reverse().join('/'));
    }
    t.push('', '*' + TX().order + '*');
    ls.forEach(function (l) { var ex = [l.vn, l.sp].filter(Boolean).join(', '); t.push(l.qty + ' x ' + l.it.name + (ex ? ' (' + ex + ')' : '') + ' – ' + money(l.price * l.qty)); if (l.note) t.push('   _' + l.note + '_'); });
    if (svc() && totalMin()) t.push('', 'Duración aprox.: ' + fmtMin(totalMin()));
    t.push('', 'Subtotal: ' + money(sub()));
    if (fee()) t.push('Delivery: ' + money(fee()));
    t.push('*Total: ' + money(sub() + fee()) + '*');
    if (f.note) t.push('', 'Comentarios: ' + f.note);
    return t.join('\n');
  }
  function validate() {
    var f = S.form, e = $('#err'), need = null;
    var msg = !lines().length ? (svc() ? 'Agrega al menos un servicio.' : 'Agrega al menos un producto.') : closed() ? TX().closed + '.' : !f.name.trim() ? (need = '[data-f="name"]', 'Escribe tu nombre.') :
      (S.cat.delivery && f.mode === 'delivery' && !f.addr.trim()) ? (need = '[data-f="addr"]', 'Escribe la dirección de entrega.') :
      (needDate() && (!f.date || f.date < minDate())) ? (need = '[data-f="date"]', svc() ? 'Elige el día de tu cita.' : 'Elige una fecha de entrega (mínimo ' + maxPre() + (maxPre() === 1 ? ' día' : ' días') + ' desde hoy).') :
      (svc() && !f.time) ? (need = '[data-f="time"]', 'Elige la hora que prefieres.') : '';
    if (e) e.textContent = msg;
    if (msg && need) { var fld = $(need); if (fld) fld.focus(); }
    return !msg;
  }
  function remember() {
    S.last = { lines: S.cart.map(function (l) { return { id: l.id, vi: l.vi, qty: l.qty, note: l.note, sp: l.sp }; }) }; saveCart();
  }
  function send() {
    if (!validate()) return;
    var txt = orderText(), url = 'https://wa.me/' + S.brand.wa + '?text=' + encodeURIComponent(txt);
    if (url.length > 7000) { toast('El pedido es muy largo. Usa “Copiar pedido”.'); return; }
    remember();
    var w = null; try { w = window.open(url, '_blank', 'noopener'); } catch (e) { /* bloqueado */ }
    if (!w) location.href = url;
  }
  function copyOrder() {
    if (!validate()) return;
    var t = orderText(); remember();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Pedido copiado'); }).catch(function () { toast('No se pudo copiar'); });
  }
  function again() {
    var l = S.last; if (!l) return;
    var n = 0;
    (l.lines || []).forEach(function (x) { var it = find(x.id); if (it && !it.soldOut) { var q = Math.min(x.qty, room(it)); if (q > 0 && add(x.id, x.vi < (it.variants || []).length ? x.vi : 0, q, x.note || '', x.sp)) n++; } });
    if (n) openCart(); else toast('Esos platos ya no están disponibles');
  }

  var tt = null;
  function toast(m) {
    var t = $('.toast'); if (t) t.remove();
    t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = m; document.body.appendChild(t);
    clearTimeout(tt); tt = setTimeout(function () { t.remove(); }, 2200);
  }

  // ---------- Eventos ----------
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.getAttribute('data-act'), id = b.getAttribute('data-id'), it;
    if (a === 'veil') { if (e.target === b) closeLayer(); return; }
    if (a === 'open') openSheet(id);
    else if (a === 'fav') {
      e.stopPropagation(); var k = S.favs.indexOf(id); if (k >= 0) S.favs.splice(k, 1); else S.favs.push(id); saveCart();
      if (S.f === 'fav') refreshList(); else { redrawCard(id); $('#cats').innerHTML = chipsRowHtml(); }
    }
    else if (a === 'pickv') { S.sel[id] = +b.getAttribute('data-v'); redrawCard(id); }
    else if (a === 'add') {
      it = find(id); if (!it) return; e.stopPropagation();
      if (!inlineVariants() && hasV(it)) openSheet(id); else if (add(id, curVi(it), 1, '', DEF_SP)) redrawCard(id);
    }
    else if (a === 'cminus') { it = find(id); minus(id, curVi(it)); redrawCard(id); }
    else if (a === 'cat') { S.f = id; refreshList(); var ch = $('#cats [aria-pressed="true"]'); if (ch && ch.scrollIntoView) ch.scrollIntoView({ inline: 'center', block: 'nearest' }); }
    else if (a === 'reset') { S.q = ''; S.f = 'all'; var qi = $('#q'); if (qi) qi.value = ''; refreshList(); }
    else if (a === 'again') again();
    else if (a === 'cart') openCart();
    else if (a === 'close') closeLayer();
    else if (a === 'sq') { it = find(S.sheet.id); S.sheet.qty = Math.max(1, Math.min(99, room(it), S.sheet.qty + (+b.getAttribute('data-d')))); redrawSheet(); }
    else if (a === 'sadd') { var sid = S.sheet.id; if (add(sid, S.sheet.vi, S.sheet.qty, S.sheet.note.trim(), S.sheet.sp)) { closeLayer(); redrawCard(sid); } }
    else if (a === 'lq') {
      var idx = +b.getAttribute('data-i'), l = S.cart[idx], d = +b.getAttribute('data-d');
      if (l) { var li = find(l.id); if (d > 0 && room(li) <= 0) { toast('⏳ Solo quedan ' + li.stock + ' de ' + li.name + ' hoy'); return; } l.qty = Math.min(99, l.qty + d); if (l.qty < 1) S.cart.splice(idx, 1); }
      saveCart(); refreshBar(); redrawCart('[data-act="lq"][data-i="' + idx + '"][data-d="' + d + '"]'); if (l) redrawCard(l.id);
    }
    else if (a === 'lrm') { var rid = S.cart[+b.getAttribute('data-i')]; S.cart.splice(+b.getAttribute('data-i'), 1); saveCart(); refreshBar(); redrawCart(); if (rid) redrawCard(rid.id); }
    else if (a === 'send') send();
    else if (a === 'copy') copyOrder();
  });
  document.addEventListener('input', function (e) {
    var t = e.target, f = t.getAttribute && t.getAttribute('data-f');
    if (t.id === 'q') { S.q = t.value; $('#secs').innerHTML = secsHtml(); return; }
    if (!f) return;
    if (f === 'snote' && S.sheet) S.sheet.note = t.value;
    else if (f === 'svar' && S.sheet) { S.sheet.vi = +t.value; redrawSheet(); }
    else if (f === 'ssp' && S.sheet) S.sheet.sp = t.value;
    else if (f === 'mode') { S.form.mode = t.value; saveCart(); redrawCart('[data-f="mode"]:checked'); }
    else if (f in S.form) { S.form[f] = t.value; saveCart(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.view) { closeLayer(); return; }
    if (e.key === 'Tab' && S.view) { // el foco se queda dentro de la hoja
      var els = [].slice.call(document.querySelectorAll('.sheet button:not([disabled]), .sheet input:not([disabled]), .sheet textarea')); if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---------- Inicio y vista previa en vivo ----------
  function modeFix() { if (!S.cat.delivery) S.form.mode = 'pickup'; else if (!S.cat.pickup) S.form.mode = 'delivery'; }
  function start() {
    theme();
    var saved = store(LS);
    if (saved && !S.preview) {
      S.cart = Array.isArray(saved.cart) ? saved.cart.filter(function (l) { return l && typeof l.id === 'string'; }).map(function (l) { return { id: l.id, vi: +l.vi || 0, qty: Math.max(1, Math.min(99, +l.qty || 1)), note: String(l.note || '').slice(0, 120), sp: String(l.sp || '').slice(0, 20) }; }) : [];
      if (Array.isArray(saved.favs)) S.favs = saved.favs.filter(function (x) { return typeof x === 'string'; }).slice(0, 200);
      if (saved.last && Array.isArray(saved.last.lines)) S.last = { lines: saved.last.lines.filter(function (l) { return l && typeof l.id === 'string'; }).slice(0, 40).map(function (l) { return { id: l.id, vi: +l.vi || 0, qty: Math.max(1, Math.min(99, +l.qty || 1)), note: String(l.note || '').slice(0, 120), sp: String(l.sp || '').slice(0, 20) }; }) };
      if (saved.form) Object.keys(S.form).forEach(function (k) { if (typeof saved.form[k] === 'string') S.form[k] = saved.form[k].slice(0, 200); });
    }
    modeFix(); cleanCart(); shell();
  }
  start();
  if (S.preview) {
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'cdata') return;
      var y = window.scrollY; S.cat = e.data.catalog; if (e.data.brand) S.brand = e.data.brand;
      if (S.f !== 'all' && S.f !== 'fav' && !S.cat.sections.some(function (s) { return s.id === S.f; })) S.f = 'all';
      theme(); modeFix();
      cleanCart(); var v = S.view; shell(); window.scrollTo(0, y); if (v === 'cart') openCart();
    });
    if (parent !== window) parent.postMessage({ type: 'ready' }, location.origin);
  }
})();
