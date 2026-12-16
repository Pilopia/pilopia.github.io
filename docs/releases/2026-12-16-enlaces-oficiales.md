# Cierre documental: enlaces oficiales de Pilopia

- Implementación: [PR #26](https://github.com/Pilopia/pilopia.github.io/pull/26).
- Candidato de `main`: `97bf01df9a7a3326babee85fe4de2c7200e71dd8`.
- [Build, SEO y E2E de staging](https://github.com/Pilopia/pilopia.github.io/actions/runs/49658787525): correctos para ese SHA. La corrida conserva el artefacto `pilopia-web-pages-97bf01df9a7a3326babee85fe4de2c7200e71dd8`.
- Alcance: activar los enlaces aprobados de Patreon, Ko-fi y PayPal en Colabora y los enlaces oficiales de Instagram y Facebook en el pie. No cambia QR, precios ni configuración de cobro. No se procesaron pagos.

Este PR solo registra el cierre. Su merge humano activa la promoción a Pages mediante el flujo existente, que selecciona el artefacto del padre del merge y exige E2E aprobado para ese SHA. Fusionar con squash o merge commit (no rebase) mientras el candidato sea la punta de `main`; si cambia, revalidar antes de fusionar. La promoción no se considera completa hasta que Pages confirme la entrega y la página pública muestre los destinos correctos.
