# Perfiles profesionales (SaaS) — guía rápida

Basado en el sistema de invitaciones, pero para **tarjetas / perfiles profesionales** (NFC, QR o link). Sin música, sin video de entrada, sin mesa de regalos ni calendario.

- **Superadministrador** (`/superadmin`): crea clientes, elige su plantilla, fija la vigencia (o sin vencimiento), cambia contraseñas y link, desactiva o elimina, y puede **editar el perfil de cualquier cliente** (botón *Editar*).
- **Cliente** (`/panel`): edita **todo** su perfil con vista previa en vivo y pulsa **Publicar** para obtener su link `/p/<link>`.

Todos entran por `/login`.

## 1. Variables de entorno (Vercel → Settings → Environment Variables)
| Variable | Para qué |
|---|---|
| `ADMIN_PASSWORD` | **Obligatoria.** Contraseña del superadministrador |
| `ADMIN_USER` | Opcional. Usuario del superadmin (por defecto `admin`) |
| `SESSION_SECRET` | Recomendada. Texto largo al azar para firmar sesiones |
| `BRAND_NAME` / `BRAND_URL` | Opcionales. Tu marca: los perfiles nuevos nacen con el pie "Desarrollado por *BRAND_NAME*" (el cliente puede editarlo o quitarlo) |
| `HOME_PROFILE` | Opcional. Link de un perfil que se muestra en la raíz `/` |
| `CRON_SECRET` | Opcional. Protege la limpieza diaria |

## 2. Almacenamiento (Vercel → Storage)
1. **Upstash Redis** (el mismo que ya usas): usuarios y perfiles. Todas las claves empiezan con `pf:`, así que puedes reutilizar la misma base de las invitaciones sin que se mezclen los usuarios (aun así, una base nueva es más ordenada).
2. **Blob** (tipo **Public**): fotos y PDF. Sin Blob todo funciona menos subir archivos.

## 3. Primer uso
1. `/login` con `admin` + tu `ADMIN_PASSWORD`.
2. **Crear cliente**: nombre, usuario, link, plantilla y vigencia (días; `0` = sin vencimiento). Marca *"Empezar con el contenido de la tarjeta de referencia"* para recrear la tarjeta que me diste (solo textos y enlaces; las imágenes las sube el cliente).
3. Copia usuario y contraseña (se muestran **una sola vez**).

## 4. Qué puede modificar el cliente (todo, agregando y quitando)
- **Perfil**: foto, nombre, cargo, descripción, portada, fondo.
- **Accesos rápidos** (iconos redondos, hasta 8).
- **Secciones** (hasta 12, reordenables): *Lista de enlaces* (hasta 12 botones), *Bloque destacado* (título, texto, filas, botón dorado con PDF) y *Texto*.
- Cada botón puede ser: enlace web, WhatsApp (número + mensaje), correo, llamada o archivo PDF subido; con 15 iconos o "letras" para logos.
- **Pie de página**, **cómo se ve al compartir** (título, descripción, imagen) y **cambio de plantilla** sin perder el contenido.

## 5. Cómo agregar una plantilla nueva (diseño fijo, contenido editable)
1. Crea `lib/templates/<id>.js` copiando `nfc-minero.js`. Ese archivo tiene:
   - `meta` (id, nombre, tipos de sección que soporta, fuentes),
   - `css` (el diseño original, **sin tocarlo**),
   - `render(datos)` (devuelve el HTML con la **misma estructura** de la plantilla original, rellenado con los datos),
   - `defaults()` y `presets` (contenido de ejemplo).
2. Regístrala en `lib/templates/index.js`.
3. Si la plantilla necesita un tipo de bloque nuevo (galería, video, testimonios…), se agrega en `SECTION_TYPES` y `cleanSection` de `lib/defaults.js` y su editor en `public/panel.html`. Las demás plantillas ignoran los tipos que no conocen.

El mismo `render` se usa en el servidor (página pública, carga rápida) y en el navegador (vista previa en vivo).

## 6. Vigencia y limpieza
La vigencia empieza al publicar y dura los días que fijes (por cliente; `0` = sin vencimiento). Puedes extender, fijar fecha exacta, quitar el vencimiento o borrar los archivos al instante. Cada día (08:00 UTC) un cron borra fotos y PDF de los perfiles vencidos (los textos se conservan).

## 7. QR y contacto
- **QR**: en `/panel` (con el perfil publicado) y en `/superadmin` (botón *QR*); se descarga en PNG o SVG.
- **Perfil público**: botones *Guardar contacto* (.vcf) y *Mostrar QR*.
- Al **cambiar el link**, el anterior redirige al nuevo, así los QR impresos y las tarjetas NFC siguen funcionando (solo para cambios hechos desde esta versión).

## 8. Tipos de perfil y módulo Carta (nuevo)

**Tipo de perfil** (lo eliges al crear el cliente o después en *Más acciones → Tipo y módulos*):
- **Profesional**: persona (cargo, bio, redes). Incluye "Guardar contacto".
- **Corporativo**: empresas (logo, rubro, servicios).
- **Comercial**: negocios (delivery, reseñas, redes y Carta). No muestra "Guardar contacto".

El superadmin filtra la lista por tipo. Además cada cliente tiene colores (paletas o color propio) y estilo de tarjeta (tarjeta o píldora) en su panel.

**Botón Carta (restaurantes y tiendas)**: se habilita por cliente, solo desde el superadmin (casilla "Habilitar el botón Carta"). Mientras no esté habilitado el cliente no ve nada y la API devuelve 403.
Al habilitarlo:
- Aparece "Administrar carta" en el panel del cliente (`/carta-admin`) y en la fila del superadmin.
- El cliente crea secciones (Combos, Refrescos…), sube fotos, cambia precios, tamaños/tallas, etiquetas, agotado, orden, y elige modo Carta (comida) o Catálogo (tienda), tema claro/oscuro, color, lista o cuadrícula.
- La tarjeta muestra un ícono rápido y un botón destacado "Carta" cuando hay al menos 1 producto. Página pública: `/p/<link>/carta`.
- Carrito de compras: el cliente final arma el pedido y se envía por WhatsApp (`wa.me`) con detalle, entrega/recojo y total. Se guarda en el navegador del visitante.

Datos: Redis `pf:catalogs` (id de tarjeta → carta). Fotos en Blob bajo `p/<id>/prod/` (requiere Vercel Blob conectado). Límites: 20 secciones, 200 productos, 8 opciones por producto.
Archivos nuevos: `lib/catalog.js`, `public/carta-admin.html`, `public/assets/carta.js|css`, regla en `vercel.json` para `/p/:slug/carta`.

### Catálogo: plantillas y modo Servicios (barberías, salones, spas)
El módulo ahora tiene **3 plantillas visuales** (`tpl`) que se eligen en *Ajustes → Apariencia* y aplican sus colores, fondo, tipografía y decoración de `carta.css`:
- **Clásica** (mejorada): cabecera con formas suaves, cuadrícula de productos más limpia y secciones con marca de color.
- **Barbería**: fondo negro, dorado, tipografía Oswald, franja de barbero, servicios como "cartel" con precio y línea punteada.
- **Salón & Spa**: crema y verde, títulos en cursiva (Cormorant), fotos en arco, botones redondeados.

Y un tercer tipo de negocio, **Servicios y citas** (`mode: 'service'`): el carrito pasa a ser una *reserva* (día y hora obligatorios, "con quién" opcional, duración total calculada a partir de "45 min", "1 h 30 min"…), sin delivery, y el mensaje de WhatsApp sale como reserva. Al crear la carta desde cero se puede partir de *Barbería* o *Salón & Spa*, que traen servicios de ejemplo. `lib/catalog.js` define `TEMPLATES`, `tplPreset()` y los presets; no hay migración necesaria (`tpl` por defecto = `classic`).
Las fuentes de las plantillas se cargan solo cuando se usan (Google Fonts).

### Carta con estilo "marino y coral" (rediseño)
La carta pública y su administrador se rediseñaron a partir de la carta de Cevichería Bebé Cangrejo, manteniendo la misma estructura del SaaS (Redis `pf:catalogs`, fotos en Blob, `/carta-admin`, `/p/<link>/carta`). Las cartas ya creadas se migran solas al estilo nuevo sin perder productos.

**Lo que ve el cliente final**: cabecera con logo y estado (Abierto / Cerrado por hoy), banner de promo relámpago con cuenta regresiva, buscador y categorías, tarjetas con foto 4:3, etiqueta, "🔥 Destacado", "⏳ ¡Solo quedan N!", "Agotado por hoy", favoritos (corazón), "Personalizar" (vista rápida con presentación, nivel de picante e indicaciones), botón "Agregar al pedido" con contador, pedido exprés ("Repetir en 1 toque"), carrito y envío por WhatsApp. Tres estilos: **Tarjetas** (comida), **Cuadrícula** (tiendas, 2 columnas en celular) y **Lista** (compacta). Claro/oscuro y dos colores (principal + de apoyo).

**Lo que administra el cliente** (`/carta-admin`):
- **Hoy**: abrir/cerrar el local con mensaje, banner de promo (1 h, 3 h, 24 h o sin fin), y una tabla rápida para cambiar precio, porciones disponibles y "agotado" de todos los productos.
- **Productos**: secciones, fotos, descripción, etiqueta, "para cuántos", porciones del día, por encargo (días antes; el cliente elige fecha), destacado, picante, opciones con precio, duplicar y reordenar.
- **Ajustes**: textos, WhatsApp, delivery/recojo, colores, fondo y estilo.
Campos nuevos en `lib/catalog.js` (versión `v:2`): `closed, closedMsg, bannerOn, bannerText, bannerEnds, accent2` y por producto `serves, featured, spice, stock, preorder`.

### Modelos de partida
Al crear un cliente eliges el tipo y, opcionalmente, un **modelo de partida** (restaurante/pollería, cevichería, tienda de ropa, empresa de servicios, consultor, perfil minero). Solo cambia colores, estilo y textos de ejemplo; los modelos de carta marcan además el módulo Carta como activado. Se definen en `PRESETS` de `lib/defaults.js`. El propio cliente también puede cambiar de plantilla desde su panel (sección «Plantillas por rubro»), con la opción de cargar o no los textos de ejemplo.

## 9. Módulo Catálogo de servicios (nuevo)
Catálogo administrable para salones, spas, tiendas y similares (basado en el diseño de «Maly Salón y Spa»). **No lleva carrito ni precios obligatorios**: cada ficha tiene un botón **Consultar** que abre el WhatsApp del negocio con el mensaje ya escrito.

- **Habilitarlo**: solo el superadmin, por cliente (casilla «Catálogo de servicios» al crear el cliente o en *Más acciones → Tipo y módulos*). Mientras no esté habilitado, la API devuelve 403.
- **Cliente**: ve «Mi catálogo» en su panel (`/catalogo-admin`). Crea **secciones** (título, nombre corto del menú, subtítulo, icono) y dentro **fichas** (nombre, descripción, precio opcional, foto). Puede reordenar, quitar, elegir fondo claro u oscuro, color dorado, texto del botón y el mensaje de WhatsApp (`{item}`, `{section}`, `{negocio}`).
- **Ejemplo**: el botón «Cargar ejemplo de salón y spa» (y el modelo de partida *Salón de belleza / spa*) carga las 9 secciones y 56 servicios del diseño original. Las fotos las sube el cliente; mientras tanto la ficha muestra el icono de su sección.
- **Tarjeta**: aparece el botón «Catálogo» (en todas las plantillas) cuando el cliente tiene WhatsApp y al menos una ficha. Página pública: `/p/<link>/catalogo`.

Datos: Redis `pf:showcase` (id de tarjeta → catálogo). Fotos en Blob bajo `p/<id>/show/`. Límites: 20 secciones, 40 fichas por sección, 300 en total.
Archivos nuevos: `lib/showcase.js`, `lib/showcase-sample.js`, `public/catalogo-admin.html`, `public/assets/catalogo.js|css`, `public/assets/showicons.js`, regla en `vercel.json` para `/p/:slug/catalogo`.

## Notas
- Probado con una base simulada: login y permisos, creación de clientes, edición (agregar/quitar/reordenar), publicación, vigencia, borrado, escapes contra XSS y enlaces `javascript:`. **La subida real a Blob, el cron y la vista en un navegador real solo se pueden probar ya desplegado.**
- Límites de Vercel Hobby: máximo 12 funciones (aquí se usan 2).

## Plantillas y módulo de reservas
- Plantillas (lib/templates/): nfc-minero, uni-azul, estudio-cafe (profesionales), lavanda-app (corporativa), link-marino y rojo-pollo (comerciales). Cada una declara en meta.form los campos de su formulario.
- Galería «Plantillas listas» en el panel: «Usar completa» / «Solo diseño», con pestañas por rubro.
- Reservas (módulo que se activa en el superadmin): /reservas-admin configura locales, barberos, servicios, horarios y días cerrados; la página pública es /p/<link>/reservas. Guarda la reserva por fecha (evita cruces) y abre el WhatsApp del negocio con el mensaje armado.
