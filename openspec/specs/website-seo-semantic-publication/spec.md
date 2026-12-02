# website-seo-semantic-publication Specification

## Purpose

Define el contrato público de SEO, semántica, accesibilidad HTML, indexación y evidencia para que cada página estática de Beastie Studio sea rastreable, verificable y publicable sin inventar datos ni introducir infraestructura.

## Requirements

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

### Requirement: La salida incluye semántica rastreable y accesible

Cada ruta pública SHALL tener un único `main`, un H1 visible, jerarquía lógica de headings y landmarks HTML apropiados. Fichas y artículos SHALL incluir `nav aria-label="Ruta de navegación"`; los enlaces internos, CTAs y títulos de juegos SHALL estar presentes en HTML estático. Las imágenes SHALL tener alt específico y dimensiones, y los enlaces con `target="_blank"` SHALL usar `rel="noopener noreferrer"`.

#### Scenario: Recorrido HTML sin JavaScript

- **DADO** una ruta pública construida
- **CUANDO** se recorre el DOM sin ejecutar JavaScript
- **ENTONCES** se encuentran un main, un H1 visible, enlaces rastreables a las páginas públicas y una jerarquía de secciones válida

#### Scenario: Descubrimiento de juegos

- **DADO** que el Inicio o un carrusel se renderiza
- **CUANDO** se desactiva JavaScript o no se interactúa con el carrusel
- **ENTONCES** Múltiplo y Boxio siguen descubriéndose mediante enlaces HTML a sus fichas

### Requirement: Los datos estructurados solo usan información verificable

Las páginas SHALL emitir JSON-LD válido y coherente con el contenido visible. Inicio SHALL poder emitir Organization y WebSite; fichas SHALL emitir VideoGame y BreadcrumbList solo con datos comprobados; Novedades y artículos SHALL emitir BlogPosting o Article y BreadcrumbList solo con autores, fechas e imágenes disponibles. No SHALL inventarse rating, review, author, sameAs, precio, edad, premios, fechas ni `dateModified`.

#### Scenario: Schema de ficha de juego

- **DADO** una ficha de Múltiplo o Boxio con captura real y URL pública confirmada
- **CUANDO** se valida su JSON-LD
- **ENTONCES** identifica el juego, su imagen real, URL canónica y breadcrumb, omitiendo campos no comprobados

#### Scenario: Artículo sin fecha o autor

- **DADO** un artículo sin fecha editorial o autor verificable
- **CUANDO** se genera su JSON-LD
- **ENTONCES** no incluye esas propiedades ni presenta el artículo como noticia reciente

### Requirement: Robots y sitemap contienen únicamente páginas publicables
Con un dominio HTTPS verificado, robots.txt y sitemap.xml SHALL contener únicamente rutas públicas reales del portal y todas las páginas de juegos publicadas en Pilopia (`/multiplo/`, `/boxio/`, `/picas-fijas/`), sin duplicados con/sin barra, `index.html`, desarrollo, noindex accidental o URLs ficticias. Sin dominio verificable, el build productivo SHALL fallar de forma explícita o dejar la generación pendiente sin emitir URLs inventadas.

#### Scenario: Sitemap productivo
- **WHEN** se genera el sitemap con `PUBLIC_SITE_URL=https://pilopia.com`
- **THEN** solo incluye páginas canónicas publicadas, incluidas las tres rutas de juego, y no tiene URLs duplicadas.

#### Scenario: Dominio ausente
- **WHEN** no existe un dominio canónico HTTPS verificable
- **THEN** no se publica un sitemap con dominio inventado y se registra la dependencia pendiente explícitamente.

### Requirement: El contenido público no contiene señales de prototipo ni claims inventados

La inspección de fuentes activas, dist, HTML, CSS, JavaScript y recursos públicos SHALL excluir copy editorial de demo del sitio, placeholder de incompletitud, WIP, TODO, URLs de prueba, tokens ficticios y claims no verificados. SHALL conservar capturas reales intactas y la expresión «Demostración inicial» cuando sea texto auténtico de la interfaz del juego; no SHALL limpiar documentación, tests o referencias históricas.

#### Scenario: Limpieza acotada al producto

- **DADO** un término de desarrollo encontrado en el repositorio
- **CUANDO** se determina si se publica
- **ENTONCES** solo se retira si aparece en fuentes activas o recursos servidos como señal de incompletitud, y se conserva si pertenece únicamente a docs, tests, historial o una función real del juego

### Requirement: La validación final produce evidencia reproducible sin desplegar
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

### Requirement: La evidencia visual no sustituye los contratos SEO y semánticos

La corrección visual SHALL conservar un `main`, un H1 único, headings lógicos, alt preciso, enlaces HTML rastreables, JSON-LD, canonical, sitemap y robots ya válidos. Las animaciones SHALL ser una mejora progresiva, no una condición para descubrir contenido, y no SHALL añadir CLS observable ni dependencias UI pesadas.

#### Scenario: HTML estable con movimiento desactivado

- **DADO** que se inspecciona una ruta sin ejecutar JavaScript o con reduced motion
- **CUANDO** se recorre el HTML de Inicio, `/juegos` y fichas
- **ENTONCES** siguen presentes main, H1, headings, enlaces de juegos, imágenes con alt y metadatos SEO/JSON-LD esperados
- **Y** el contenido no depende de una clase, un hover o un transform para ser descubrible

### Requirement: La validación separa automatización de decisiones humanas

Los checks de build, `npm run test`, `npm run test:browser`, navegador, viewports, computed styles, assets y enlaces SHALL ejecutarse por el executor configurado y conservar evidencia observable. PR, merge, despliegue, revisión final de marca, dominio y validaciones físicas SHALL quedar explícitamente fuera de la autoridad del executor y bajo control humano.

#### Scenario: Resultado no declarado por markup o build solamente

- **DADO** que build y tests técnicos están verdes
- **CUANDO** no existe evidencia visual y de navegador del parallax y las interacciones
- **ENTONCES** la entrega permanece pendiente o bloqueada, con la causa documentada
- **Y** no se declara completado, desplegado ni sincronizado como finalizado
