## MODIFIED Requirements

### Requirement: Cada ruta pública tiene un contrato de metadatos único
Toda URL pública generada SHALL servirse con `lang="es"`, charset, viewport, iconografía real, robots coherente, un único title y description específicos, canonical absoluto normalizado bajo `https://pilopia.com/`, y metadatos Open Graph/Twitter coherentes con la ruta. Las imágenes sociales SHALL ser locales, versionadas y absolutas; no SHALL aparecer localhost, `file://`, URLs vacías o referencias a Stitch.

#### Scenario: Metadatos de una ruta pública
- **WHEN** se inspecciona el HTML sin ejecutar JavaScript
- **THEN** contiene title, description, canonical, `og:locale=es_CO`, `og:site_name`, tipo, URL, imagen, `twitter:card=summary_large_image`, título, descripción, imagen y alt, sin duplicados.

#### Scenario: Canonical de una ruta
- **WHEN** se calcula el canonical de una ruta pública del portal
- **THEN** la URL es absoluta HTTPS en pilopia.com, conserva la barra final de la URL entregada y no contiene `index.html`.

#### Scenario: Normalización de canonical
- **WHEN** una ruta se solicita con barra final o con `index.html`
- **THEN** ambas variantes apuntan al único canonical HTTPS absoluto de Pilopia, con la barra final establecida.

### Requirement: Robots y sitemap contienen únicamente páginas publicables
Con un dominio HTTPS verificado, robots.txt y sitemap.xml SHALL contener únicamente rutas públicas reales del portal y todas las páginas de juegos publicadas en Pilopia (`/multiplo/`, `/boxio/`, `/picas-fijas/`), sin duplicados con/sin barra, `index.html`, desarrollo, noindex accidental o URLs ficticias. Sin dominio verificable, el build productivo SHALL fallar de forma explícita o dejar la generación pendiente sin emitir URLs inventadas.

#### Scenario: Sitemap productivo
- **WHEN** se genera el sitemap con `PUBLIC_SITE_URL=https://pilopia.com`
- **THEN** solo incluye páginas canónicas publicadas, incluidas las tres rutas de juego, y no tiene URLs duplicadas.

#### Scenario: Dominio ausente
- **WHEN** no existe un dominio canónico HTTPS verificable
- **THEN** no se publica un sitemap con dominio inventado y se registra la dependencia pendiente explícitamente.

### Requirement: La validación final produce evidencia reproducible del artefacto y producción
La entrega SHALL incluir una matriz de todas las páginas públicas generadas del portal y los tres videojuegos, con title, description, canonical, OG/Twitter, schema, imagen y estado de enlaces, además de resultados observables de build, tests declarados, validación de robots/sitemap/JSON-LD, semántica, accesibilidad, imágenes y enlaces. Las métricas de laboratorio SHALL diferenciarse de métricas reales de usuarios y la indexación SHALL declararse solo con evidencia verificable.

#### Scenario: Auditoría completa de rutas
- **WHEN** se ejecutan las comprobaciones sobre las páginas públicas del portal y sus tres juegos
- **THEN** se reportan todas las rutas, sus metadatos, schemas, medios, enlaces y fallos.

#### Scenario: Sin evidencia de indexación
- **WHEN** no se dispone de evidencia de Search Console o Bing que confirme indexación
- **THEN** el informe SHALL declarar el estado como desconocido o pendiente, no indexado.

#### Scenario: Evidencia de navegador
- **WHEN** un navegador de laboratorio comprueba desktop y móvil, renderizado con y sin JavaScript, enlaces e imágenes
- **THEN** conserva resultados observables separados de Core Web Vitals reales de usuarios y no declara como resuelta la indexación.

#### Scenario: Contraste y objetivos táctiles en la portada
- **WHEN** se comprueba la portada en móvil con Lighthouse y Playwright
- **THEN** los bloques que aparecen al desplazarse mantienen su contraste durante la transición, los rótulos editoriales alcanzan 4.5:1 y los puntos del carrusel tienen al menos 24 × 24 px de área objetivo.
