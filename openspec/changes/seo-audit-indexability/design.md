## Context

Ver proposal y specs. El portal es Astro estático; los tres juegos se generan y despliegan en repositorios separados. La validación del portal puede comprobar inclusión y forma canónica de las URLs de juegos, mientras que cada repo de juego valida su propio HTML compilado.

## Goals / Non-Goals

**Goals:** sitemap completo, HTML construido verificable, 404 de marca y evidencia operativa.

**Non-Goals:** cambiar URLs, migrar hosting, añadir analítica, declarar indexación sin evidencia o configurar DNS desde un acceso que no existe.

## Decisions

- Canonicalizar rutas Astro a barra final porque las rutas publicadas ya redirigen a esa variante.
- Mantener tests de salida compilada en `node:test`, sin nueva dependencia de producción.
- Ejecutar CI en pull request separado del deploy, que continúa limitado a `main`.
- Mantener URLs externas de los juegos como entradas explícitas del catálogo; no fingir que sus HTML se compilan en el repo del portal.

## Risks / Trade-offs

- El test de links que dependa de red sería inestable → los checks de CI resuelven recursos locales; un rastreo de producción documentado verifica HTTP real.
- Forzar HTTPS requiere configuración del servicio → se habilitará en GitHub Pages si la plataforma lo permite y se comprobará el comportamiento HTTP real; cambios DNS quedan fuera.
