## Project

Reviews App: an Astro 7 app that follows section 17 (Server Islands - Prisma) of the DevTalles Astro course. It lists places and their reviews. Classes through 17-07 (Server Actions with Prisma: `getPlaces` and Node adapter) are in progress.

Course material lives outside this repository in `/home/antonydev/antonydev-scrapping-cursos/devtalles/astro/`: `clases/17-*.md`, `transcripciones/17-*.srt` and `INDICE.md`. Downloadable resources are in `/home/antonydev/antonydev-recursos-descargables-cursos/devtalles/astro/seccion-17-server-islands-prisma/`. Read the class file and its transcript before implementing a class, and implement only the requested class.

Stack: Astro 7, Tailwind v4 through `@tailwindcss/vite` and `ClientRouter` (View Transitions). Data: PostgreSQL on Neon (`DATABASE_URL` in `.env`) and Prisma 5 (`prisma`, `@prisma/client`). Adapter: `@astrojs/node` (`output: "static"`, the Astro 7 equivalent of the course `hybrid`). Planned for later classes: Server Islands. The course does not use React or other UI integrations.

## Development

When starting the dev server, use background mode:

```
pnpm astro dev --background
```

Manage the background server with `pnpm astro dev stop`, `pnpm astro dev status`, and `pnpm astro dev logs`.

## Conventions

- 4-space indent, double quotes, semicolons (`.prettierrc`). After editing `.astro`, `.ts`, `.js` or `.mjs`, run `pnpm format`; it also applies the blank-line rules from `scripts/post-prettier-style.mjs`.
- Every file opens with a fixed-length banner comment, and every instruction carries a comment above it.
- DOM node variables in client scripts use a `$` prefix.
- Client scripts listen to `astro:page-load`, not `DOMContentLoaded`, because `ClientRouter` swaps pages.
- Imports use the `@/*` alias, which maps to the repository root (`@/src/...`).
- Code comments and UI copy are in Spanish.
- Server-side logging uses `@antonydevtech/dev-logger` (`createLogger`), not raw `console.log`.

## Project map

| Path | Contents |
| ---- | -------- |
| `src/layouts/` | `MainLayout` |
| `src/components/` | `PlaceCard`, `Star` |
| `src/pages/` | `/` |
| `src/actions/` | `getPlaces` (`places/get-places.action.ts`) |
| `src/db/` | Shared `PrismaClient` |
| `src/styles/` | Tailwind entry point |
| `prisma/` | `schema.prisma` |
| `references/` | Project notes |
| `scripts/` | `post-prettier-style.mjs` |

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
