# Design: Staging LAN y promoción inmutable en `pilopia.github.io`

- En `push` a `main`, el runner `self-hosted` (`pilopia-staging`) compila Astro con `PUBLIC_SITE_URL=https://pilopia.com`, ejecuta `npm test`, levanta `pilopia-staging` en `192.168.0.194:8103` y sube `dist` como `pilopia-pages-${GITHUB_SHA}`.
- En `pull_request` `closed` (merged, rama `doc-close-*`), `promote-pages.yml` resuelve `${MERGE_SHA}^1`, ubica la corrida exitosa de `deploy.yml` para ese SHA, descarga `pilopia-pages-${SHA}` y lo publica en GitHub Pages.
