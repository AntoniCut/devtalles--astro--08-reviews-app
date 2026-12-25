# Server Islands (clase 17-11)

La página `/place/[id]` sigue siendo **HTML estático**. Solo el bloque de disponibilidad se pide al servidor cuando el usuario abre la ficha. Eso es un **Server Island**: `server:defer` + `slot="fallback"`.

Prerequisito: [Páginas estáticas de lugares](./05-paginas-estaticas-lugares.md). Demo: [server-islands.com](https://server-islands.com/). Docs: [Server islands](https://docs.astro.build/en/guides/server-islands/).

## Quick path

1. Componente `Availability.astro` que llama `getAvailabilityById`.
2. En `/place/[id]`: `<Availability server:defer placeId={...}>`.
3. Hijo con `slot="fallback"` (el «Espere» con `animate-pulse`).
4. Recargar la ficha: primero el fallback, a los 3 s el mensaje azul o rojo.

## Cómo funciona

| Pieza | Rol |
| --- | --- |
| Página `place/[id]` | Prerender en build (`getStaticPaths`). Sale al toque. |
| `server:defer` | En el HTML queda un script + el fallback. El island se pide a un endpoint propio. |
| `slot="fallback"` | Placeholder visible hasta que llega el HTML del island. |
| `getAvailabilityById` | Delay de 3 s + cupo aleatorio. Es el «backend» del island. |
| Adapter Node | Obligatorio: sin adapter no hay `server:defer`. Ya está desde 17-07. |

Cada island carga **solo**. Uno lento no bloquea el resto de la página.

## Qué cambió respecto al video (Astro 4.14 → 7)

El curso graba Server Islands **experimentales**. Acá son **estables**.

| Curso (Astro 4) | Acá (Astro 7) |
| --- | --- |
| `experimental: { serverIslands: true }` | No hace falta. |
| `await actions.getAvailabilityById(placeId)` | `await Astro.callAction(actions.getAvailabilityById, placeId)` |
| `console.log(error)` | `createLogger` (`log.error`) |
| Flag experimental si sale «cannot find server component name» | En 7.5 no aplica. |

`export const prerender = false` en `Availability.astro` está en el código descargable del curso. El interruptor real del island es `server:defer` en la página.

En producción, si hay varios servidores o deploys solapados, fijá `ASTRO_KEY` (`astro create-key`). Si no, cada build genera otra clave y los props cifrados del island dejan de descifrarse.

## Archivos

1. `src/components/Availability.astro` — `callAction` + mensaje azul (`isAvailable`) o rojo.
2. `src/pages/place/[id].astro` — island con fallback «Espere».
3. `src/actions/places/get-availability-by-id.action.ts` — action de 17-10 (sin cambios).

## Checklist (17-11)

- [ ] `Availability` recibe `placeId: string`.
- [ ] La ficha usa `server:defer` y `slot="fallback"`.
- [ ] Al recargar se ve «Espere» y, a los 3 s, el cupo.
- [ ] Recargar de nuevo puede cambiar el mensaje (es aleatorio).
- [ ] El resto de la ficha (título, texto, imagen) no espera esos 3 s.
- [ ] `astro.config.mjs` no tiene `experimental.serverIslands`.
