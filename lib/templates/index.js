// Registro de plantillas. Para agregar una nueva: crea lib/templates/<id>.js (mismo formato que nfc-minero.js) y agrégala aquí.
const LIST = [require('./nfc-minero'), require('./uni-azul'), require('./estudio-cafe'), require('./link-marino'), require('./rojo-pollo'), require('./lavanda-app'), require('./oro-negro')];

const get = (id) => LIST.find((t) => t.meta.id === id) || LIST[0];
const has = (id) => LIST.some((t) => t.meta.id === id);
const ids = () => LIST.map((t) => t.meta.id);
// Lo que el panel necesita saber de cada plantilla (sin el css ni el render)
const info = () => LIST.map((t) => ({ id: t.meta.id, name: t.meta.name, desc: t.meta.desc, sections: t.meta.sections, kinds: t.meta.kinds || [], form: t.meta.form || {}, fontsHref: t.meta.fontsHref, sample: t.presets && t.presets.demo ? t.presets.demo() : t.defaults(), presets: Object.keys(t.presets || {}) }));

module.exports = { LIST, get, has, ids, info };
