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

Las siguientes mediciones Lighthouse móvil corresponden a la producción **antes** de estos cambios (02-12-2026); se reemplazarán después del despliegue:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP laboratorio | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Portal | 83 | 93 | 100 | 100 | 4.54 s | 0.002 | 0 ms |
| Múltiplo | 90 | 96 | 100 | 100 | 2.961 s | 0.001 | 96 ms |
| Boxio | 92 | 100 | 100 | 92 | 2.671 s | 0.036 | 0 ms |
| Picas y Fijas | 99 | 88 | 100 | 100 | 0.348 s | 0.076 | 0 ms |

Lighthouse no produce INP: INP es una métrica de campo. Estas cifras son laboratorio, no Core Web Vitals reales de visitantes. No hay acceso comprobado a CrUX/Search Console para reportar LCP, INP o CLS de campo.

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

Pendiente de completar después del merge: SHA publicado por cada repositorio, estado de workflows, respuestas/canonicals/sitemap en producción, Lighthouse posterior y estado de las configuraciones autenticadas.

Vault de Obsidian: no se localizó un vault Pilopia montado en el entorno local; no se modificó documentación fuera de este repositorio.
