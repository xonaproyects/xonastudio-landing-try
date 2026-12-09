# xonastudio-landing-try

Landing de captación de XonaStudio ("Hacé tu primer video 3D gratis"), separada de la web
(`apps/web`, antes `/try`). Sitio **estático** (Next.js 15 `output: "export"` + next-intl +
Tailwind 3) pensado para Netlify. Idiomas: `/es/`, `/en/`, `/pt/`.

## Correr

```bash
npm install
npm run dev          # http://localhost:3010 (la raíz no redirige en dev: abrí /es/)
npm run check-all    # type-check + lint (incl. check:focus) + prettier
npm run build        # genera out/es, out/en, out/pt
npm start            # sirve out/ en :3010 (npx serve)
```

Gestor de paquetes: **npm**. Node 20 (`.nvmrc`).

## Deploy en Netlify

1. Importar el repo `xonaproyects/xonastudio-landing-try` en Netlify (ramas: `production` es lo público).
2. La config está en `netlify.toml`: build `npm run build`, publish `out`, Node 20.
   Un sitio por idioma desde el mismo repo: cada sitio lleva la variable `LANDING_LOCALE`
   (`es`, `en` o `pt`) y su raíz abre siempre ese idioma (`scripts/locale-root.mjs`, post-build).
   Sin la variable, la raíz elige por idioma del navegador.
3. `public/_redirects` manda `/` a `/en/`, `/pt/` o `/es/` según el idioma del navegador (español por defecto).
   Lleva `!` (forzado) porque `public/index.html` existe como respaldo sin Netlify y, sin `!`, el archivo ganaría.

## Dónde se cambia cada cosa

- **Prompts, videos, galería, `REF_CODE`, `SIGNUP_URL`, links de Claude/ChatGPT:** `src/components/try/try-config.ts`.
- **Textos:** namespace `try` de `messages/{es,en,pt}.json`.
- **Secciones:** `src/components/try/try-sections.tsx`; página en `src/app/[locale]/page.tsx`.
- **Botón y tooltip:** copias de `@xonastudio/ui` (repo privado, Netlify no lo puede instalar) en
  `src/components/ui/`; tokens y preset en `src/styles/`. Si cambia el design system, hay que re-copiar.

## Reglas

Código en inglés; sin indicador de foco (`npm run check:focus`); controles con la escala 28/32/40 del `Button`.
