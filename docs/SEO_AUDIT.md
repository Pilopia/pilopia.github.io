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

## Estado de configuración externa (2026-12-02)

- **Cloudflare (DNS, SSL/TLS y Edge Certificates):**
  - Registros DNS observados en Cloudflare (plan Free, DNS Setup Full): cuatro registros `A` proxied para `pilopia.com` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`), un `CNAME` proxied `www.pilopia.com -> silverberdi.github.io` y un `TXT` `zoho-verification` preexistente. Se mantuvo GitHub Pages como hosting sin alterar los registros existentes; únicamente se añadió el registro `TXT` nuevo de verificación de Google en `@` (`DNS only`, TTL `Auto`).
  - Certificado Edge Universal y Backup para `*.pilopia.com, pilopia.com`: activos (`Managed`), con expiración el `2027-02-28` (certificado público Let's Encrypt válido del `2026-11-30` al `2027-02-28`).
  - Modo SSL/TLS confirmado: **`Full`** (sin riesgo de bucle al activar redirección en borde). En Edge Certificates estaban activos `Opportunistic Encryption`, `TLS 1.3` y `Automatic HTTPS Rewrites`, con `Minimum TLS Version: TLS 1.0 (default)` y `Always Use HTTPS` desactivado.
  - Acción aplicada: se activó **`Always Use HTTPS`** en Cloudflare Edge Certificates.
  - Validación posterior (`curl -sI -L`):
    - `http://pilopia.com/` → `301` → `https://pilopia.com/` (`200`, 1 redirección).
    - `http://www.pilopia.com/` → `301` → `https://www.pilopia.com/` → `301` → `https://pilopia.com/` (`200`, 2 redirecciones).
    - `https://pilopia.com/` → `200` (0 redirecciones).
    - `https://www.pilopia.com/` → `301` → `https://pilopia.com/` (`200`, 1 redirección).
    - `http://pilopia.com/multiplo/` → `301` → `https://pilopia.com/multiplo/` (`200`, 1 redirección).
    - `https://pilopia.com/multiplo/`, `https://pilopia.com/boxio/` y `https://pilopia.com/picas-fijas/` → `200` (0 redirecciones). Sin bucles ni cambios de rutas, caché u origen.
- **Google Search Console:**
  - No existía ninguna propiedad previa; se creó la propiedad de dominio `pilopia.com` y quedó **verificada** mediante el registro `TXT` añadido en Cloudflare (propagación confirmada por DNS `@1.1.1.1`).
  - Se envió `https://pilopia.com/sitemap.xml`: estado **`Correcto`**, última lectura `2026-12-02`, **15 páginas descubiertas**.
  - Inspección de URL y solicitudes de indexación (sin usar Google Indexing API):
    - `https://pilopia.com/`: **La página está indexada** (servida por HTTPS).
    - `https://pilopia.com/multiplo/`: no indexada (`Descubierta: actualmente sin indexar`, sitemap y referencia detectados) → **indexación solicitada** (añadida a cola de rastreo prioritaria).
    - `https://pilopia.com/boxio/`: no indexada (`Google no reconoce esta URL`) → **indexación solicitada**.
    - `https://pilopia.com/picas-fijas/`: no indexada (`Google no reconoce esta URL`) → **indexación solicitada**.
    - Las tres URLs de juegos quedan pendientes de rastreo/indexación por parte de Google; no se declaran indexadas hasta confirmación en Search Console.
- **Bing Webmaster Tools e IndexNow / Crawler Hints:**
  - El sitio no estaba registrado previamente. Tras autenticar la sesión interactiva, se importó la propiedad verificada `https://pilopia.com/` directamente desde Google Search Console (permiso de solo lectura en GSC).
  - Se envió `https://pilopia.com/sitemap.xml`: `Known sitemaps: 1`, `0` errores, `0` advertencias, estado **`Submitted` / `Processing`**. Los informes generales muestran el aviso inicial de procesamiento de datos (hasta 48 h).
  - Evaluación de **Cloudflare Crawler Hints**: en `Caching -> Configuration`, `Crawler Hints (Beta)` está disponible en el plan gratuito y actualmente **desactivado**. No se activó ni se añadió código o clave de IndexNow al repositorio durante este cambio para respetar el alcance sin alteración de caché ni código. Propuesta recomendada a futuro: activar Crawler Hints en el dashboard de Cloudflare como vía gratuita compatible con IndexNow sin mantener claves ni clientes propios en GitHub Pages; su impacto se limita a compartir señales de cambio de contenido con buscadores participantes bajo los *Supplemental Terms* de Cloudflare.

### Backends y WebSockets

- **Boxio:** `https://boxio.silverman.pro/api/health` respondió `200` con `ok: true` y `engine: true`. Desde el origen de Pilopia, el endpoint WSS de una partida inexistente aceptó el upgrade sin crear sala ni alterar estado del backend (valida transporte WebSocket, no partida completa).
- **Picas y Fijas:** `/health` y `/config` en `picas-api.silverman.pro` respondieron `200` (`onlineFeatures: true`). El handshake WSS desde `https://pilopia.com` devolvió **`403`**, mientras que sin encabezado `Origin` el upgrade se aceptó. Un desajuste en `ALLOWED_ORIGINS` es una causa posible pero no confirmada. Queda documentado como bloqueo pendiente de revisión por el responsable del backend; no se modificaron backends ni se crearon partidas de prueba.
- **Múltiplo:** no declara endpoint WebSocket en su configuración frontend actual; su ruta alojada respondió `200`.

## Pendientes para cierre y seguimiento

- Esperar el procesamiento del sitemap en Bing Webmaster Tools (hasta 48 h) y la indexación efectiva de `/multiplo/`, `/boxio/` y `/picas-fijas/` en Google Search Console y Bing.
- Revisión por el responsable del backend de Picas y Fijas del `403` en el handshake WSS con `Origin: https://pilopia.com`.
- Decidir en una iteración posterior si se activa Cloudflare Crawler Hints (sin cambios de código) o una clave dedicada de IndexNow.

