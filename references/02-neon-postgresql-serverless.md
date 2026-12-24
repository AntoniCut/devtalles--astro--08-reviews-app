# Neon: PostgreSQL serverless (clase 17-05)

Neon es Postgres gestionado en la nube con cómputo y almacenamiento separados: autoscaling, ramas (branches) y **scale to zero** cuando no hay consultas. En Reviews App usamos Neon como base remota antes de conectar Prisma (17-06) y Server Islands.

Documentación consultada con Context7: [Neon Docs](https://neon.com/docs).

## Ruta rápida

1. Entrá a [Neon Console](https://console.neon.tech/) con tu cuenta (GitHub u otro proveedor).
2. Abrí el proyecto que ya creaste para este curso (región cercana a vos, base tipo `reviews-database` o el nombre que elegiste).
3. En la barra del proyecto, **Connect** → copiá la cadena **PostgreSQL** (sin Prisma todavía; eso es 17-06).
4. **Postgres database → SQL Editor**: pegá el script del [Gist del curso](https://gist.github.com/Klerith/7d12a27e25038fcfbbbe3c1e87ca433d) y ejecutalo (`Ctrl+Enter` / `Cmd+Enter`).
5. **Tables**: confirmá la tabla `Place` y los cuatro registros de ejemplo.
6. Guardá la cadena en `.env` en la raíz del repo (ya está en `.gitignore`). No commitees credenciales.

## Cuenta y proyecto

| Tema | Qué hacer |
| ---- | --------- |
| Registro | [neon.tech](https://neon.tech/) → Sign up / Log in (p. ej. GitHub). |
| Plan Free | ~500 MB, suficiente para el curso; límites del tier en la consola. |
| Nuevo proyecto | Nombre del proyecto, versión de Postgres, nombre de la base, región → **Create project**. |
| Cadena propia | Usá siempre **tu** cadena; la del vídeo del curso se elimina después de grabar. |

## Cadenas de conexión

En **Connect** elegí el driver (Postgres, Node, etc.). Lo importante para la app es la URL `postgresql://…`.

| Uso | Cadena | Notas |
| --- | ------ | ----- |
| App / runtime (recomendado) | Con **connection pooling** activado (`-pooler` en el host) | Variable típica: `DATABASE_URL`. |
| Prisma CLI (migraciones, introspección) | **Sin** pooler (conexión directa) | En 17-06 suele usarse `DATABASE_URL_UNPOOLED` además de la pooled. |

Ejemplo de forma (valores ficticios):

```bash
# Aplicación (pooler)
DATABASE_URL="postgresql://USER:PASSWORD@ep-xxx-pooler.region.aws.neon.tech/DBNAME?sslmode=require"

# Prisma migrations (directa, sin -pooler)
DATABASE_URL_UNPOOLED="postgresql://USER:PASSWORD@ep-xxx.region.aws.neon.tech/DBNAME?sslmode=require"
```

Neon **exige SSL/TLS**; las cadenas del modal suelen incluir `sslmode=require`. Más opciones: [Connect securely](https://neon.com/docs/connect/connect-securely).

Referencia general: [Connect from any app](https://neon.com/docs/connect/connect-from-any-app).

## SQL Editor y datos del curso

1. Consola → **Postgres database → SQL Editor**.
2. Elegí branch (p. ej. `production`) y la base del proyecto.
3. Pegá y ejecutá el contenido de `tabla-place.sql` del Gist.

Esquema que deja el Gist:

| Columna | Tipo | Rol |
| ------- | ---- | --- |
| `id` | `serial` | PK |
| `title` | `varchar` | Nombre del lugar |
| `description` | `varchar` | Texto |
| `avg_rating` | `decimal` | Promedio |
| `image` | `varchar` | Archivo de imagen (paths locales en clases posteriores) |

Guía del editor: [Query with Neon SQL Editor](https://neon.com/docs/get-started/query-with-neon-sql-editor).

## Variables de entorno en Astro

Creá `.env` en la raíz de `08-reviews-app`:

```bash
DATABASE_URL="postgresql://…"
# Opcional hasta Prisma 17-06:
# DATABASE_URL_UNPOOLED="postgresql://…"
```

Astro carga variables de entorno según su [guía de variables de entorno](https://docs.astro.build/en/guides/environment-variables/). Hasta integrar Prisma, solo necesitás conservar la cadena a mano para el siguiente paso.

Ejemplo mínimo con `pg` (no es parte de 17-05; referencia oficial):

```javascript
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
pool.on("error", (err) => console.error("Postgres pool error:", err.message));
```

Fuente: [Express + node-postgres](https://neon.com/docs/guides/express).

## Comportamiento serverless

Si el cómputo está en **Idle** (scale to zero), la primera conexión o consulta lo reactiva (puede haber unos segundos de latencia). Eso aplica al SQL Editor, `psql` o la app. Estado en **Branches** en la consola: [Scale to zero](https://neon.com/docs/guides/scale-to-zero-guide).

## Checklist (17-05)

- [ ] Proyecto Neon creado en tu cuenta.
- [ ] `Place` creada y con datos del Gist.
- [ ] Cadena PostgreSQL copiada y guardada en `.env`.
- [ ] Tabla visible en **Tables**.
- [ ] Ningún secreto en git (`git status` sin `.env`).

## Siguiente paso

Clase **17-06**: guía local [Prisma con Neon y Astro](./03-prisma-neontech-astro.md). Para migraciones futuras, cadena pooled + directa según [Prisma migrations on Neon](https://neon.com/docs/guides/prisma-migrations).