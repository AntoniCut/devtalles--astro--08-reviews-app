# Server Actions con Prisma (clase 17-07)

En esta clase el acceso a Neon deja de vivir en el frontmatter de `/` y pasa por una **Server Action**. La idea del curso: toda interacción con la base entra por `src/actions/`, aunque el código de la página también corra en el servidor.

Prerequisito: [Prisma con Neon y Astro](./03-prisma-neontech-astro.md).

## Qué cambió respecto al video (Astro 4.14 → 7)

El curso graba Astro **4.14** con `experimental.actions` y `output: "hybrid"`. Este repo usa Astro **7.5**:

| Curso (Astro 4) | Acá (Astro 7) |
| --- | --- |
| `experimental: { actions: true }` | No hace falta: Actions son estables desde 4.15. |
| `npx astro add node` + `output: "hybrid"` | `@astrojs/node` + `output: "static"` (el `hybrid` de v4 se fusionó en `static`). |
| `await actions.getPlaces()` en el frontmatter | `await Astro.callAction(actions.getPlaces, undefined)` — en SSR/frontmatter Astro 7 exige el wrapper. |
| `console.log` | `@antonydevtech/dev-logger` (`createLogger`). |

Documentación: [Actions](https://docs.astro.build/en/guides/actions/), [Node adapter](https://docs.astro.build/en/guides/integrations-guide/node/), [upgrade: hybrid → static](https://docs.astro.build/en/guides/upgrade-to/v5/).

## Archivos

1. `src/actions/places/get-places.action.ts` — `defineAction` sin `input`; `prisma.place.findMany()`; `try/catch`; `log.error` y `throw "Error getting places"`.
2. `src/actions/index.ts` — `export const server = { getPlaces }`.
3. `astro.config.mjs` — `adapter: node({ mode: "standalone" })`, `output: "static"`.
4. `src/pages/index.astro` — `Astro.callAction`, `places = data ?? []`, un `PlaceCard` por registro (sin props todavía: eso es 17-08).

## Checklist (17-07)

- [ ] `src/actions/index.ts` exporta `server` con `getPlaces`.
- [ ] `getPlaces` consulta Prisma y no recibe argumentos.
- [ ] `/` llama la action con `Astro.callAction` y pinta una tarjeta por lugar.
- [ ] Adapter Node instalado; `output` no es `"server"`.
- [ ] Logs con `createLogger`, no `console.log`.
