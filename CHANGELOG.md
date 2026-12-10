# Changelog

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), versionado [SemVer](https://semver.org/lang/es/).

## [0.5.4] - 2026-12-09

### Fixed

- En computadora el video queda centrado respecto de toda la pantalla (el selector de idioma flota arriba).

## [0.5.3] - 2026-12-09

### Fixed

- En computadora, título y video quedan centrados en la pantalla.

## [0.5.2] - 2026-12-09

### Fixed

- En el celular el botón principal aparecía dos veces (debajo del video y en la barra fija): queda solo la barra.

## [0.5.1] - 2026-12-09

### Removed

- Marca "XonaStudio" sobre los videos.

## [0.5.0] - 2026-12-09

### Changed

- La página va por pasos: primero se mira el video entero; al terminar aparece "Empezar gratis", que abre el prompt; copiado el prompt, el botón pasa a "Abrir XonaStudio". El paso alcanzado queda guardado en el navegador.
- "Abrir XonaStudio" lleva al registro con link de referido.
- Pasos: copiar el prompt, abrir XonaStudio, pegarlo.

### Added

- Botón "Copiar URL del MCP" para conectar XonaStudio en Claude o ChatGPT.

### Removed

- Marca y etiqueta "Gratis" del encabezado, etiqueta "Video 3D con IA" y bajada del título.

## [0.4.2] - 2026-12-09

### Added

- Video principal en inglés y portugués, con voz y subtítulos en cada idioma.

## [0.4.1] - 2026-12-09

### Changed

- Bordes de los reproductores menos redondeados (14 px).

## [0.4.0] - 2026-12-09

### Added

- Video principal: pantalla completa. Un toque lo reproduce con sonido; mientras corre no hay controles, otro toque muestra pausa, silencio y pantalla completa un momento.
- Galería infinita hacia los dos lados.
- Marca "XonaStudio" sobre los videos (también en pantalla completa), sin opción de descarga, picture-in-picture ni menú del botón derecho.
- Medidor, cajita y carburador en inglés y portugués en la galería.

### Removed

- El botón fijo de silencio arriba a la derecha del video principal.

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
