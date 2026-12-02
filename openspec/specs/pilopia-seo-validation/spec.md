# pilopia-seo-validation Specification

## Purpose
Definir cómo se comprueba que el HTML estático de Pilopia y las URLs de sus juegos publicados pueden descubrirse e indexarse con canonicales, sitemap y recursos coherentes.

## Requirements

### Requirement: La publicación mantiene un sitemap canónico y completo
El build SHALL producir un sitemap XML válido con cada página pública del portal, artículo publicado y cada juego publicado, usando URLs HTTPS canónicas con barra final, sin duplicados ni URLs ficticias.

#### Scenario: Sitemap de producción
- **WHEN** se construye el sitio con `PUBLIC_SITE_URL=https://pilopia.com`
- **THEN** el sitemap válido incluye `/`, `/multiplo/`, `/boxio/` y `/picas-fijas/` y cada URL pertenece al dominio canónico.

#### Scenario: Rutas de portal
- **WHEN** una ruta estática de portal o artículo se lista en el sitemap
- **THEN** su URL canónica termina en barra final y la salida construida contiene su documento HTML.

### Requirement: La salida compilada se valida antes de integrarse
El pipeline de pull request SHALL validar el HTML real de `dist`, metadatos únicos, canonical, enlaces internos, robots, sitemap y JSON-LD, sin ejecutar el workflow de despliegue.

#### Scenario: Metadatos y canonical
- **WHEN** se ejecutan los controles SEO sobre cada HTML público construido
- **THEN** cada página contiene un único title, description, canonical HTTPS y directiva de indexación coherente, y su JSON-LD se puede parsear.

#### Scenario: Enlaces locales rotos
- **WHEN** una referencia interna del HTML apunta a una ruta o recurso que no existe en el artefacto
- **THEN** el control de pull request falla e identifica el archivo y enlace.

### Requirement: Las páginas de error no se indexan
La página estática 404 SHALL conservar identidad Pilopia, ayudar a volver a contenido público y declarar `noindex`.

#### Scenario: Ruta inexistente
- **WHEN** GitHub Pages sirve la página 404 para una ruta inexistente
- **THEN** el usuario recibe una página reconocible de Pilopia con enlace al catálogo y los robots reciben `noindex`.
