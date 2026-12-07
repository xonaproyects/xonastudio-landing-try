# Changelog

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), versionado [SemVer](https://semver.org/lang/es/).

## [0.1.0] - 2026-12-07

### Added

- Landing separada de la web (antes `/try` en `apps/web`): hero con video, pasos, caja de prompt, galería, herramientas, FAQ y cierre, en es/en/pt.
- Sitio estático (`output: "export"`, `trailingSlash`) listo para Netlify, con redirección de `/` por idioma del navegador.
- Copia local de `Button` y `Tooltip` del design system, con sus tokens, para no depender del paquete privado.
