# Plan: crear 08-reviews-app (solo clase 17-04)

- **Fecha:** 2026-12-24
- **Modelo del plan:** Claude Sonnet 5.6
- **Estado:** implementado, sin commit

Destino: `/home/antonydev/antonydev-desarrollos/02-devtalles-desarrollos/devtalles.antonydev.tech/astro/08-reviews-app`

## Decisiones

- **Prisma y NeonTech no se instalan todavía.** La clase 17-04 no los usa; entran en 17-05 y 17-06. Quedan anotados en `AGENTS.md` como stack previsto.
- **Sin adapter ni Server Islands.** También son de clases posteriores.
- **Sin React ni otras integraciones**, como indica la clase.
- **Favicon:** queda el de Astro por defecto.
- **Sin `dev.mjs` ni `stop-dev.mjs`:** Astro 7 incluye `astro dev --background`, `stop`, `status` y `logs`. Del proyecto 07 se copia `post-prettier-style.mjs`.
- **Tarjeta:** se parte de `component.html`, en `/home/antonydev/antonydev-recursos-descargables-cursos/devtalles/astro/seccion-17-server-islands-prisma/tailwind-css-e-commerce-product-card/`. Se conservan la imagen externa y el texto originales; las imágenes locales entran en 17-08. El proyecto final del curso se usa solo como referencia de clases CSS.
- **Sin commits**, salvo que se pidan.

## Pasos

### 1. Scaffold

- `pnpm create astro@latest 08-reviews-app --template minimal --install --git`
- `pnpm astro add tailwind --yes` (Tailwind v4 con `@tailwindcss/vite`)
- `pnpm add -D prettier prettier-plugin-astro`
- `pnpm-workspace.yaml` con `allowBuilds` para `esbuild` y `sharp`

### 2. Configuración, igual que en el 07

- `.prettierrc`: 4 espacios, comillas dobles, punto y coma, plugin de Astro
- `package.json`: script `format` = Prettier + `node scripts/post-prettier-style.mjs`
- `tsconfig.json`: strict y alias `@/*` a la raíz
- `scripts/post-prettier-style.mjs`: copia exacta de la versión del 07
- `.gitignore`: añadir `workflow/`
- Carpetas `workflow/` y `references/`
- `AGENTS.md` adaptado del 07: proyecto, comandos, convenciones y mapa

### 3. Clase 17-04

- `src/styles/global.css` (lo genera `astro add tailwind`)
- `src/layouts/MainLayout.astro`: importa los estilos, `<ClientRouter />`, `body` con `bg-gray-200`, `main` con `container m-auto max-w-5xl px-5 mt-20` y `<slot />`
- `src/components/Star.astro`: el SVG `w-5 h-5 text-yellow-300` extraído de `component.html`
- `src/components/PlaceCard.astro`: la tarjeta de `component.html` con estos cambios:
    - las clases `dark:` pasan a ser las clases por defecto (`bg-gray-800`, `border-gray-700`, `text-white`)
    - la imagen usa `pb-5 rounded-lg overflow-hidden` en lugar de `rounded-t-lg p-8`
    - las 5 estrellas son `<Star />` dentro de un `div` con `flex flex-1`, seguidas del rating `5.0`
    - se elimina el último `div` (precio `$599` y botón "Add to cart")
- `src/pages/index.astro`: `h1` "Lugares" (`text-3xl font-extrabold`), texto "Mostrar los lugares para reseñas" y `grid grid-cols-3 gap-4` con `PlaceCard`
- `src/actions/.gitkeep`: carpeta reservada para las Server Actions

Todos los archivos `.astro`, `.ts` y `.mjs` llevan banner y comentario por instrucción, según `skill-astro` y `skill-format-comment-code`. Comentarios y textos en español.

### 4. Verificación

- `pnpm format` y `pnpm build` sin errores
- `pnpm astro dev --background`, revisar la home en el navegador y `pnpm astro dev stop`

### 5. Engram

- Guardar la creación del proyecto y las decisiones en el proyecto `08-reviews-app`.

## Riesgo

Ninguno: proyecto nuevo, no modifica el 07.
