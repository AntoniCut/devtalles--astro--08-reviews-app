# Prisma con Neon y Astro (clase 17-06)

[Prisma](https://www.prisma.io/) es un ORM para Node.js/TypeScript: en lugar de escribir SQL a mano (`INSERT`, `SELECT`, …), usás un cliente type-safe que refleja tus tablas. En Reviews App conectamos Prisma a la base **ya creada en Neon** (17-05), introspectamos el esquema y preparamos consultas desde el frontmatter de Astro (servidor).

Documentación consultada con Context7: [Prisma Docs](https://www.prisma.io/docs).

**Prerequisito:** [Neon: PostgreSQL serverless](./02-neon-postgresql-serverless.md) — tabla `Place`, datos del Gist y `DATABASE_URL` en `.env`.

## Ruta rápida

1. En la raíz del repo: `npx prisma init` (crea `prisma/schema.prisma` y actualiza `.env`).
2. Asegurá `provider = "postgresql"` en el `datasource` y `DATABASE_URL` con la cadena de Neon (Connect → PostgreSQL).
3. Duplicá `.env` → `.env.template` (placeholders, sin secretos) para compartir la forma del proyecto.
4. `npx prisma db pull` — genera el modelo `Place` desde la base remota.
5. `pnpm add @prisma/client` y `npx prisma generate` — cliente listo para importar.
6. Creá `src/db/index.ts` con una instancia exportada de `PrismaClient`.
7. En `src/pages/index.astro` (bloque `---` del servidor): `await prisma.place.findMany()` y logueá con `@antonydevtech/dev-logger` (`log.info("places => ", places)`).

## Comandos que importan

| Paso | Comando | Qué hace |
| ---- | ------- | -------- |
| Inicializar | `npx prisma init` | Carpeta `prisma/`, `schema.prisma`, `.env` con `DATABASE_URL`. |
| Introspección | `npx prisma db pull` | Lee tablas/columnas de Neon y escribe modelos en `schema.prisma`. |
| Dependencia runtime | `pnpm add @prisma/client` | Paquete que importás en la app. |
| Generar cliente | `npx prisma generate` | Tipos y API (`prisma.place`, etc.) según el schema actual. |

Si cambiás columnas o tablas **solo en Neon**, repetí **`db pull`** y después **`generate`**. Sin `generate`, el cliente no coincide con el schema.

Guías oficiales: [Quickstart](https://www.prisma.io/docs/getting-started/quickstart), [Introspection (`db pull`)](https://www.prisma.io/docs/orm/prisma-schema/introspection).

## `schema.prisma` tras `db pull`

Con la tabla del curso, el modelo suele quedar así (nombres en PascalCase; el acceso en código es `prisma.place`):

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Place {
  id          Int     @id @default(autoincrement())
  title       String  @db.VarChar
  description String  @db.VarChar
  avg_rating  Decimal @db.Decimal
  image       String  @db.VarChar
}
```

Campos opcionales en la base aparecen con `?` en el modelo. `@map` / `@@map` solo si renombrás tablas o columnas respecto a SQL.

## Variables de entorno

| Variable | Uso en 17-06 |
| -------- | ------------ |
| `DATABASE_URL` | Cadena PostgreSQL de Neon; la lee `schema.prisma` vía `env("DATABASE_URL")`. |

En el modal **Connect** de Neon copiá la cadena de **tu** proyecto (pooler recomendado para la app). Detalle pooled vs directa: [Neon: cadenas de conexión](./02-neon-postgresql-serverless.md#cadenas-de-conexión). Para **migraciones** futuras con `prisma migrate`, Neon y Prisma suelen pedir una URL directa aparte; en esta clase solo introspectamos una base ya existente.

`.env` no va a git. `.env.template` sí puede ir, con valores de ejemplo.

## Cliente compartido (`src/db/index.ts`)

Patrón del curso (proyecto de referencia `astro-server-island-main`):

```typescript
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
```

Importá siempre desde `@/src/db` (alias `@/*` en este repo). En desarrollo con muchos recargas, algunos equipos cachean `PrismaClient` en `globalThis` para no abrir conexiones de más; la clase arranca con la versión mínima de arriba.

## Uso en Astro (servidor)

El frontmatter y el código de nivel superior en `.astro` corren en el **servidor**; ahí es seguro usar Prisma.

```astro
---
import { createLogger } from "@antonydevtech/dev-logger";
import { prisma } from "@/src/db";

const log = createLogger({ scope: "index" });
const places = await prisma.place.findMany();

log.info("places => ", places);
---
```

`findMany()` sin `where` devuelve todos los registros del Gist. Los objetos incluyen `id`, `title`, `description`, `avg_rating`, `image` con tipos inferidos por el cliente generado.

Otras operaciones habituales (documentación): `create`, `update`, `delete`, `findUnique`, `findFirstOrThrow`. API: [Prisma Client reference](https://www.prisma.io/docs/orm/prisma-client).

## ORM en una frase

Un ORM traduce entre modelos en código y filas en Postgres: ayuda con tipos, parametrización (menos riesgo de inyección SQL) y mantenimiento del esquema. Alternativas citadas en el curso: TypeORM u otros; Prisma es el elegido en la sección 17.

## Checklist (17-06)

- [ ] `prisma/` con `schema.prisma` apuntando a `postgresql` y `DATABASE_URL`.
- [ ] `db pull` ejecutado; modelo `Place` visible en el schema.
- [ ] `@prisma/client` instalado y `prisma generate` sin errores.
- [ ] `src/db/index.ts` exporta `prisma`.
- [ ] `index.astro` consulta la base y el dev server muestra los lugares en consola.
- [ ] `.env` fuera del repositorio; `.env.template` actualizado si aplica.

## Siguiente paso

Clase **17-07**: centralizar acceso a datos en **Server Actions** (`src/actions/`) en lugar de llamar a Prisma directamente desde cada página. Así podés cambiar consultas o incluso la fuente de datos sin tocar todas las vistas.