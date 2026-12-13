# Proposal: Entorno LAN de Pilopia y promoción controlada a Pages

## Context
El portal público (`Pilopia/pilopia.github.io`) actualmente publica directo a GitHub Pages en cada push a `main`. Se requiere alinear el flujo con el estándar de dos etapas: el PR1 integrado en `main` despliega al contenedor LAN (`192.168.0.194:8103`), valida la salida y guarda el artefacto exacto del SHA; el PR2 documental (`doc-close-*`) promueve ese artefacto a GitHub Pages sin reconstruirlo.

## Scope
- Añadir `Dockerfile.staging` y `deploy/nginx-staging.conf`.
- Actualizar `.github/workflows/deploy.yml` para desplegar al runner `self-hosted` (`pilopia-staging`) en `192.168.0.194:8103` y guardar el artefacto `pilopia-pages-<SHA>`.
- Añadir `.github/workflows/promote-pages.yml` para promover el artefacto validado al fusionarse un PR `doc-close-*`.
