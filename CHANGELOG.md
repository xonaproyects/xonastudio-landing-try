# Changelog

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), versionado [SemVer](https://semver.org/lang/es/).

## [0.3.0] - 2026-12-09

### Added

- Selector de idioma (ES · EN · PT) en el encabezado.
- Videos por idioma: el principal y los de la galería llevan una versión por idioma (`videoFor`); mientras falte una, se muestra la de español.

### Removed

- La variable `LANDING_LOCALE` de la 0.2.0: ya no hace falta ninguna variable de entorno.

## [0.2.0] - 2026-12-09

### Added

- Variable `LANDING_LOCALE` (`es`, `en`, `pt`): el sitio abre siempre ese idioma en la raíz. Permite un sitio de Netlify por cuenta desde el mismo repo.

### Fixed

- Se oculta el cartel "Powered by Netlify", que tapaba el botón principal en el celular.

## [0.1.0] - 2026-12-07

### Added

- Landing separada de la web (antes `/try` en `apps/web`): hero con video, pasos, caja de prompt, galería, herramientas, FAQ y cierre, en es/en/pt.
- Sitio estático (`output: "export"`, `trailingSlash`) listo para Netlify, con redirección de `/` por idioma del navegador.
- Copia local de `Button` y `Tooltip` del design system, con sus tokens, para no depender del paquete privado.
