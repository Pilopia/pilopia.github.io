# Pilopia — auditoría SEO técnica

Última revisión: 2026-12-02. Sitio público: <https://pilopia.com>. Alcance: portal Astro y páginas públicas de Múltiplo, Boxio y Picas y Fijas.

## Estado inicial observado en producción

La inspección se ejecutó sobre el HTML y las respuestas HTTP públicas, sin asumir indexación por aparecer en el sitemap.

- El portal y las tres rutas de juegos respondían `200` por HTTPS. `/robots.txt` permitía el rastreo y referenciaba el sitemap. El XML era válido, pero incluía 12 URLs del portal y omitía los tres juegos publicados.
- El HTML del portal y de Múltiplo exponía contenido sin JavaScript. Boxio y Picas y Fijas entregaban una shell SPA casi vacía para rastreadores sin JavaScript; carecían de descripción, canonical y contenido H1 inicial. Picas conservaba en el título el nombre anterior, Beastie Studio.
- Los canonicales del portal omitían la barra final, mientras que las rutas publicadas de juegos la usan. El acceso HTTP al dominio raíz respondía `200` en vez de redirigir a HTTPS; `www` sobre HTTP también podía terminar en HTTP. La variante `https://www.pilopia.com` sí redirigía al dominio raíz HTTPS.
- Una URL inexistente presentaba la página genérica de GitHub Pages. La salida HTML no ofrecía `srcset` para las imágenes principales y descargaba fuentes desde Google Fonts.
- En los archivos HTML inspeccionados había títulos y descripciones adecuados en el portal; no se hallaron bloqueos `noindex` involuntarios. Una URL técnica `/cdn-cgi/l/email-protection` observada en enlaces de correo procede del reescrito de Cloudflare y no es una ruta de contenido del sitio.

## Cambios incluidos en el código

- Canonicales y enlaces internos del portal normalizados con barra final; sitemap generado con 15 rutas canónicas e incluyendo `/multiplo/`, `/boxio/` y `/picas-fijas/`.
- 404 propia con `noindex,follow`, enlaces de vuelta al catálogo y exclusión del sitemap.
- Verificadores sobre el HTML compilado del portal y de cada juego: metadatos, canonical, Open Graph/Twitter, JSON-LD, fallback sin JS, enlaces y presencia de recursos responsive.
- Contenido de fallback rastreable en las shells de Boxio y Picas y Fijas; metadatos y `VideoGame` JSON-LD específicos. La identidad visible de Picas pasa a Pilopia.
- Fuentes Outfit y Plus Jakarta Sans servidas desde el mismo sitio, con sus licencias OFL. Variantes WebP responsive para hero, capturas y portadas; se conservan los originales.
- CI de PR para las cuatro compilaciones/verificaciones SEO. El workflow de publicación del portal ejecuta los tests del artefacto antes de subirlo.

No se cambian URLs públicas, DNS, proveedor de hosting, identidad visual ni se añaden analítica, publicidad o trackers.

## Validación de laboratorio

Las mediciones Lighthouse móvil siguientes se tomaron en producción el 02-12-2026, después del despliegue final. Son resultados de laboratorio y pueden variar entre ejecuciones:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP laboratorio | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Portal | 98 | 100 | 100 | 100 | 2.2 s | 0 | 0 ms |
| Múltiplo | 92 | 100 | 100 | 100 | 3.1 s | 0 | 0 ms |
| Boxio | 95 | 100 | 100 | 100 | 2.7 s | 0 | 120 ms |
| Picas y Fijas | 98 | 100 | 100 | 100 | 1.8 s | 0 | 0 ms |

Lighthouse no produce INP: INP es una métrica de campo. Estas cifras no son Core Web Vitals reales de visitantes. No hay acceso autenticado a CrUX/Search Console para reportar LCP, INP o CLS de campo. Las cuatro páginas alcanzaron 100 en SEO, accesibilidad y buenas prácticas en esta ejecución. La medición sigue señalando LCP de laboratorio superior a 2.5 s en Múltiplo y Boxio; se registra como oportunidad de optimización, sin afirmar fallo de campo.

## Google Search Console, Bing e IndexNow

A fecha de revisión no se pudo confirmar una propiedad de Search Console ni una cuenta de Bing Webmaster Tools autenticada. No se agregó un TXT DNS ni se enviaron sitemaps o solicitudes de indexación. Las credenciales locales disponibles autentican GitHub, pero no conceden acceso a Google, Bing o Cloudflare. No se afirma que páginas estén indexadas.

Bloqueo para completar esta parte: iniciar sesión en Google Search Console, Bing Webmaster Tools y Cloudflare mediante sesión interactiva del titular. Después, verificar la propiedad de dominio `pilopia.com` por DNS, enviar `https://pilopia.com/sitemap.xml`, inspeccionar las páginas principales y considerar importación de GSC e IndexNow en Bing. IndexNow requiere una clave servida en el dominio y su envío no garantiza indexación. No usar Google Indexing API para páginas de juegos/artículos.

La redirección HTTP→HTTPS requiere configurar Cloudflare o confirmar el modo SSL/TLS antes de cambiarla; la GitHub Pages API consultada indicó `https_enforced: false`. No se cambia DNS ni se activa una redirección a ciegas para evitar un bucle si Cloudflare usa Flexible SSL.

## Seguimiento

**Semanal (Search Console/Bing, cuando estén habilitados):** errores de sitemap, páginas excluidas y su motivo, errores de rastreo, solicitudes nuevas de indexación y cambios de cobertura. Revisar también fallos de CI SEO.

**Mensual:** clics, impresiones, CTR y posición por página/consulta; páginas indexadas vs. válidas; Core Web Vitals de campo (LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 como umbrales “good” de referencia); Lighthouse laboratorio en los cuatro entrypoints; enlaces rotos y crecimiento del sitemap.

## Checklist para nuevas publicaciones

1. Añadir texto visible y útil en HTML inicial; no depender exclusivamente de que el bot ejecute JavaScript. Las afirmaciones educativas deben ser verificables y acotadas.
2. Definir URL estable y con barra final, título y descripción únicos, canonical, `lang`, H1 semántico, jerarquía de headings, navegación enlazada y enlaces internos rastreables.
3. Añadir OG/Twitter, imagen con dimensiones/alt apropiado y JSON-LD que describa fielmente el contenido. Para juego, usar `VideoGame`; para artículo, `BlogPosting`; conservar `Organization`, `WebSite`, `WebPage` y breadcrumbs cuando aplican.
4. Incluir solo rutas públicas con respuesta 200 en sitemap. Probar robots, 404/noindex, enlaces, recursos, compilación, Lighthouse móvil y navegación con JavaScript desactivado.
5. Para portadas/capturas, incluir dimensiones, alt, formatos comprimidos y variantes `srcset` verificables. Mantener el original como recurso íntegro.
6. Ejecutar workflows del PR y no declarar indexación hasta tener evidencia de Search Console/Bing.

## Evidencia posterior al despliegue

Auditoría final: 2026-12-02. Sitemap HTTP 200, XML con 15 URLs únicas y todas respondieron 200 con título; incluye los tres juegos y las páginas del portal. El robots.txt respondió 200, permite rastreo y enlaza al sitemap. Los canonicales de las cuatro páginas principales coinciden con sus URLs HTTPS con barra final. La ruta inexistente probada respondió 404 y trae noindex. Playwright con JavaScript desactivado verificó las 15 rutas públicas, su H1 visible, título y canonical; el navegador no necesitó ejecutar JS para encontrar estos contenidos. Los tests del artefacto compilado se ejecutan en los pipelines de PR y los workflows de publicación.

| Repositorio | Pull request SEO | SHA publicado |
|---|---|---|
| [Pilopia/pilopia.github.io](https://github.com/Pilopia/pilopia.github.io) | [#8](https://github.com/Pilopia/pilopia.github.io/pull/8), [#9](https://github.com/Pilopia/pilopia.github.io/pull/9), [#10](https://github.com/Pilopia/pilopia.github.io/pull/10) | bec8b204d7b3ded8ee3f7720294f27817d117a3c |
| [Pilopia/multiplo](https://github.com/Pilopia/multiplo) | [#7](https://github.com/Pilopia/multiplo/pull/7), [#8](https://github.com/Pilopia/multiplo/pull/8) | 397fd05359f16fe4d91678eac4eace266bac415f |
| [Pilopia/boxio](https://github.com/Pilopia/boxio) | [#7](https://github.com/Pilopia/boxio/pull/7), [#8](https://github.com/Pilopia/boxio/pull/8) | 0236916616e6e60ea8efa775a213e7b98df8381a |
| [Pilopia/picas-fijas](https://github.com/Pilopia/picas-fijas) | [#7](https://github.com/Pilopia/picas-fijas/pull/7), [#8](https://github.com/Pilopia/picas-fijas/pull/8), [#9](https://github.com/Pilopia/picas-fijas/pull/9) | d6c283c67abac775bcefe3c29507ba2b6ad5c25f |

Workflows de frontend completados correctamente. En Boxio se omitió el job de despliegue de contenedores/backend; esta auditoría solo actualiza el frontend estático. No se alteraron DNS, Pages, repositorios ni despliegues backend.

## Pendientes de acceso externo

- Google Search Console: no hay sesión/conector disponible para confirmar si ya existe propiedad, verificar DNS TXT, enviar sitemap o inspeccionar/solicitar indexación. Ninguna URL se declaró indexada ni se solicitó indexación.
- Bing Webmaster Tools: no hay sesión para confirmar la propiedad, importar GSC o enviar sitemap. IndexNow no quedó configurado.
- Cloudflare: HTTP en el dominio raíz aún responde por HTTP sin redirigir a HTTPS (http://pilopia.com/ devuelve 200); http://www termina en el dominio HTTP. https://www sí redirige al dominio canónico HTTPS. La API de GitHub Pages indicó https_enforced: false. No se alteró la redirección sin acceso a Cloudflare ni confirmación de su modo SSL/TLS, para evitar un bucle.
- No se encontró un vault de Obsidian de Pilopia montado localmente; esta documentación vive en el repositorio del portal.

Para desbloquear las configuraciones externas, el titular debe iniciar sesión en Search Console, Bing Webmaster Tools y Cloudflare en una sesión interactiva disponible. No compartir tokens ni secretos por chat.

## Validación externa posterior — 2026-12-02

### Cloudflare, DNS y HTTPS

- El DNS público de pilopia.com y www.pilopia.com resuelve a direcciones proxy de Cloudflare; no se modificaron registros.
- El certificado presentado por pilopia.com fue válido durante esta revisión: CN pilopia.com, Let's Encrypt, del 30 de noviembre de 2026 al 28 de febrero de 2027.
- La prueba confirmó que https://pilopia.com/ responde 200 y https://www.pilopia.com/ redirige al apex HTTPS. http://pilopia.com/ sigue respondiendo 200 y http://www.pilopia.com/ redirige al apex HTTP. Always Use HTTPS no quedó verificado ni activado.
- El titular indicó que dejó abierta la pestaña autenticada de Cloudflare. El controlador integrado de navegador terminó con “trusted Node process exited unexpectedly” antes de poder seleccionar pestañas. Un contexto de Playwright temporal no reutilizó sesiones y llegó al inicio de sesión/verificación de Cloudflare; no se usó ni copió el perfil existente ni se intentó resolver la verificación automáticamente.
- Diagnóstico local de la extensión: Chrome estaba ejecutándose, la extensión estaba instalada y habilitada en el perfil Default y el manifiesto de Native Messaging era válido. Tras abrir una ventana de recuperación en ese perfil y reintentar una vez, el cliente de navegador siguió terminando con el mismo error antes de enumerar pestañas. El procedimiento oficial indica reinstalar Browser desde la interfaz de ChatGPT cuando esto persiste. La ventana de recuperación se abrió en about:blank; no se introdujeron credenciales.
- Por ese bloqueo no se pudo comprobar el modo SSL/TLS ni activar Always Use HTTPS. Antes de modificarlo hay que confirmar el modo de origen en el dashboard; [Cloudflare documenta que Flexible puede provocar bucles si el origen fuerza HTTPS](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/flexible/). No se cambiaron DNS, SSL/TLS, reglas, certificados ni configuración de Pages.

### Search Console y Bing

- No fue posible inspeccionar propiedades existentes, registrar dominio, añadir un TXT, verificar titularidad, enviar el sitemap o solicitar indexación: el controlador no pudo tomar la pestaña del titular y el perfil temporal no está autenticado.
- No se envió ninguna URL para indexar y no se declara ninguna página indexada. No se utilizó Google Indexing API.
- IndexNow queda como propuesta, sin cambios de código. Primero conviene verificar GSC y luego importar el sitio y sitemap a Bing si la cuenta lo permite; [Bing permite importar propiedades verificadas de Search Console](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b). Cloudflare Crawler Hints, [disponible en el plan gratuito y compatible con IndexNow](https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/), es la vía preferida para notificar cambios sin añadir un cliente propio ni gestionar una clave en el repositorio. Requiere activar la opción en el dashboard y confirmar su comportamiento en Bing Webmaster Tools. No está habilitado aún.

### Backends y WebSockets

- Boxio: https://boxio.silverman.pro/api/health respondió 200 con ok: true y engine: true. Desde un origen de Pilopia, el endpoint WSS de una partida inexistente aceptó el upgrade; la comprobación usó un ID inexistente y no creó una sala ni cambió estado del backend. Esto valida el transporte WebSocket, no una partida multijugador completa.
- Picas y Fijas: /health y /config en picas-api.silverman.pro respondieron 200 y la configuración pública informa onlineFeatures: true. El handshake WSS desde https://pilopia.com respondió 403; sin encabezado Origin, el upgrade se aceptó. El código tiene un allowlist de ALLOWED_ORIGINS, así que un desajuste con https://pilopia.com es una causa probable, pero no se pudo leer la configuración activa ni descartar una regla de Cloudflare. Se conserva como bloqueo de multijugador. No se cambió el backend ni se intentó crear una partida de prueba.
- Múltiplo no declara un endpoint WebSocket en su configuración frontend actual; su ruta alojada respondió 200 durante esta validación. No hay conexión multijugador que comprobar allí en esta arquitectura.

No se detectó una regresión de las rutas HTTPS revisadas. Las acciones siguientes requieren acceso a la pestaña autenticada: confirmar modo SSL/TLS, evaluar y activar la redirección HTTPS; verificar dominios en Google/Bing y procesar el sitemap; revisar el diagnóstico del 403 de Picas con el responsable del backend.

