# Páginas estáticas de lugares (clase 17-09)

Ruta dinámica `/place/[id]` **prerenderizada** en build: una página HTML por cada fila que devuelve `getPlaces`. El enlace desde `PlaceCard` (`/place/${place.id}`) deja de dar 404.

Prerequisito: [Server Actions con Prisma](./04-server-actions-prisma.md).

## Qué hace el video

1. Crear `src/pages/place/[id].astro`.
2. Implementar `getStaticPaths`: en **build**, llamar `getPlaces`, mapear `data` a `{ params: { id }, props: { place } }`.
3. Sin `getStaticPaths`, con `output: "static"`, Astro no puede generar las URLs dinámicas.
4. En la página: `Astro.params.id`, `Astro.props.place`, layout en grid (texto + estrellas + imagen).
5. Tras `pnpm build`, en `dist/client/place/{id}/index.html` (o la ruta equivalente del adapter) aparece una carpeta por id.
6. Comentario **TODO** donde irá el Server Island (clase siguiente).

## Astro 7 en este repo

| Curso | Acá |
| --- | --- |
| `await actions.getPlaces()` en `getStaticPaths` | **`Astro.callAction` no está permitido dentro de `getStaticPaths`** (`UnavailableAstroGlobal`). Se usa la misma consulta que la action: `listPlaces()` en `src/actions/places/list-places.ts`. |
| `getPlaces` action | Sigue existiendo; su `handler` llama a `listPlaces()`. |
| `index.astro` | `await Astro.callAction(actions.getPlaces, undefined)` en frontmatter (sí tiene `Astro`). |

`output: "static"` + adapter Node mantiene el modo híbrido del curso: rutas estáticas generadas en build; otras partes del proyecto pueden seguir usando el servidor más adelante (Server Islands).

## Archivos

1. `src/pages/place/[id].astro` — `getStaticPaths`, detalle del lugar, `Image` y estrellas (misma idea que `PlaceCard`).
2. `src/actions/places/list-places.ts` — Prisma compartido entre action y rutas estáticas.
3. `src/components/PlaceCard.astro` — ya enlaza a `/place/${place.id}` (17-08).

## Checklist (17-09)

- [ ] Existe `getStaticPaths` que usa `getPlaces`.
- [ ] Cada lugar tiene `params.id` y `props.place`.
- [ ] `/place/1` … `/place/N` muestran título, descripción, rating e imagen.
- [ ] Rutas no definidas devuelven 404.
- [ ] `pnpm build` genera HTML estático por id en `dist/`.
- [ ] Marcador TODO para Server Island en la columna de detalle.