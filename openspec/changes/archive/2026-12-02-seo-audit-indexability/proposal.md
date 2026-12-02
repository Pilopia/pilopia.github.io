## Why

La auditoría de producción detectó que el sitemap omite las tres rutas públicas de juegos, que sus URLs de portal usan redirecciones por barra final y que el dominio HTTP no converge de forma consistente a HTTPS. El catálogo de juegos vive en repositorios separados y debe auditarse y probarse junto al portal.

## What Changes

- Normalizar canonicales y sitemap a URLs HTTPS con barra final, e incluir las tres rutas de juego publicadas.
- Probar el HTML construido, metadatos, enlaces locales, robots, sitemap y JSON-LD en CI de pull requests.
- Publicar una página 404 de marca con `noindex`.
- Documentar la auditoría, evidencia de producción, límites de métricas y procedimiento de publicación SEO.

## Capabilities

### New Capabilities
- `pilopia-seo-validation`: controles reproducibles de indexabilidad del portal y catálogo.

### Modified Capabilities
- `website-seo-semantic-publication`: canonicals, sitemap, rastreabilidad y validación pasan a reflejar Pilopia y sus tres juegos.

## Impact

Astro, `src/data/seo.js`, generador de sitemap, salida `dist`, tests, workflow de CI y documentación SEO. El sitio mantiene sus rutas y hosting actual.
