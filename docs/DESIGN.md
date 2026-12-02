# Diseño e identidad visual

## Fuente visual
Proyecto Stitch: docs/design/references/README.md

Pantallas encargadas: Inicio desktop/móvil, Juegos desktop, Nosotros desktop, Novedades desktop/móvil, artículo de Múltiplo desktop, Apóyanos desktop/móvil. **El agente debe comprobar qué capturas y HTML de referencia están efectivamente adjuntos antes de considerarlos accesibles.** Las pantallas de Stitch NO son prueba de que el código esté integrado en este repositorio.

## Sistema de diseño «Warm Editorial Arcade»
- Base marfil cálido: `#FFF8F4` (alternativa suave `#FDFBF7`).
- Terracota: `#D3432B`.
- Azul ultramarino: `#2A5CDE`.
- Verde: `#1F8A65`.
- Mostaza: `#E59F24`.
- Texto oscuro: `#1E1B18`.
- Encabezados: Outfit. Texto: Plus Jakarta Sans.
- Estética lúdico-editorial, cálida, moderna, sin visual de guardería ni interfaz corporativa rígida.
- Botones y controles cómodos en pantallas táctiles; objetivo 48×48 px, contraste y foco visibles.
- Reutilizar componentes de navegación, tarjeta de juego, tarjeta de artículo, footer, banner de apoyo y CTA flotante; no duplicar diseños por página.

## Identidad aprobada
**Nombre exacto: PILOPIA**, en singular.
Logo horizontal publicado: isotipo de formas circulares superpuestas en terracota y azul, con una forma oscura y un destello claro; wordmark **Pilopia** en oscuro con detalles de color. El favicon usa el isotipo sin wordmark. `public/assets/brand/pilopia-logo.svg` y `public/favicon.svg` son las referencias vigentes.

**No generar ni redibujar un logo nuevo.** El archivo final aprobado debe incorporarse y comprobarse. No llamar «SVG definitivo» a una conversión automática de píxeles; la vectorización se revisará como artefacto separado. Evitar utilizar imágenes de los juegos inventadas como capturas reales.

## Distribución editorial
Hero legible + catálogo destacado como protagonista. Novedades con tarjetas, categorías y plantilla de lectura cómoda. Apoyo presente pero no invasivo. Footer con «Juegos hechos con cariño.» e invitación a apoyar. Adaptación móvil real, menú accesible y botón flotante sin bloquear elementos.

## Regla para Mini Me
Donde falte una referencia visual o archivo definitivo, conservar un placeholder explícito y reportar dependencia. No sustituir la falta de assets por generación no autorizada.

## Fuente visual local para Mini Me
**Usar exclusivamente** los archivos en `docs/design/references/`, inventariados en `docs/design/references/README.md`. No consultar Stitch. Inicio desktop se reconstruye desde los fragmentos versionados con `restore-home-desktop.py`. Las nueve capturas de pantalla del inventario y las tres ilustraciones conceptuales están incorporadas; los recursos de marca definitivos siguen pendientes.
