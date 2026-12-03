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

## Notas
- Probado con una base simulada: login y permisos, creación de clientes, edición (agregar/quitar/reordenar), publicación, vigencia, borrado, escapes contra XSS y enlaces `javascript:`. **La subida real a Blob, el cron y la vista en un navegador real solo se pueden probar ya desplegado.**
- Límites de Vercel Hobby: máximo 12 funciones (aquí se usan 2).
