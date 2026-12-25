# Deploy al VPS

La app ya está publicada en [https://devtalles.antonydev.tech/astro/08-reviews-app/](https://devtalles.antonydev.tech/astro/08-reviews-app/). Un `push` a `main` dispara GitHub Actions, que entra por SSH al VPS y corre `scripts/deploy-vps.sh`.

Prerequisito: [Prisma con Neon y Astro](./03-prisma-neontech-astro.md) — el build consulta Neon, así que el servidor necesita `DATABASE_URL`. Server Islands: [Server Islands](./06-server-islands.md).

## Ruta rápida (día a día)

1. En tu máquina: commit y `git push origin main`.
2. En GitHub: **Actions** → workflow **Deploy VPS** en verde.
3. Abrí la URL pública: home, una ficha `/place/1` y el island de disponibilidad.

Si el workflow falla, el mismo script se puede correr a mano (más abajo). Nginx y el `.env` del VPS no se tocan en cada cambio.

## Qué hay en el servidor

| Pieza | Valor |
| --- | --- |
| URL pública | `https://devtalles.antonydev.tech/astro/08-reviews-app/` |
| Clon Git | `/var/www/devtalles.antonydev.tech/astro/08-reviews-app` |
| Repo | [AntoniCut/devtalles--astro--08-reviews-app](https://github.com/AntoniCut/devtalles--astro--08-reviews-app) |
| Proceso PM2 | `08-reviews-app` |
| Node | `HOST=127.0.0.1` `PORT=4323` → `dist/server/entry.mjs` |
| Nginx | `location ^~ /astro/08-reviews-app/` → `http://127.0.0.1:4323` |
| Build | `pnpm build:node` (`SITE` + `BASE=/astro/08-reviews-app/`) |

El puerto `4321` ya lo usa `05-astro-http`. Por eso esta app escucha en `4323`.

## Por qué no alcanza con `pnpm build`

`pnpm build` deja `base` en `/`. En el VPS las rutas viven bajo `/astro/08-reviews-app/`. El script `build:node` inyecta:

```bash
SITE=https://devtalles.antonydev.tech BASE=/astro/08-reviews-app/ astro build
```

Los enlaces, el favicon y las imágenes usan `withBase()` (`src/consts.ts`) para respetar ese prefijo.

## `node_modules` en el VPS

Sí hace falta. El adapter de Node en modo standalone arranca `dist/server/entry.mjs`, y ese proceso sigue importando paquetes (`@prisma/client`, `@antonydevtech/dev-logger`, …). Además el servidor **buildea**: Astro, Prisma y el adapter están en las dependencias.

No copies el `node_modules` de tu máquina. Instalá en el VPS con `pnpm install --frozen-lockfile`: Prisma y `sharp` traen binarios de la plataforma.

## Deploy automático

Archivos:

1. `.github/workflows/deploy-vps.yml` — `push` a `main` o **Run workflow**.
2. `scripts/deploy-vps.sh` — `git pull --ff-only`, `pnpm install --frozen-lockfile`, `pnpm build:node`, `pm2 restart 08-reviews-app`, health check a `http://127.0.0.1:4323/astro/08-reviews-app/`.

Secrets del repo (Settings → Secrets and variables → Actions). Los valores no van en Git:

| Secret | Uso |
| --- | --- |
| `VPS_HOST` | IP o hostname del VPS |
| `VPS_USER` | Usuario SSH |
| `VPS_SSH_KEY` | Clave privada de deploy |
| `VPS_KNOWN_HOSTS` | Línea de `known_hosts` del VPS |

El job escribe la clave, abre SSH con `StrictHostKeyChecking=yes` y ejecuta el script en el clon.

## Deploy manual

Cuando Actions no corre, o para el primer arranque después de clonar:

```bash
ssh USUARIO@HOST
cd /var/www/devtalles.antonydev.tech/astro/08-reviews-app
git pull --ff-only origin main
pnpm install --frozen-lockfile
pnpm build:node
pm2 restart 08-reviews-app
curl -fsSI http://127.0.0.1:4323/astro/08-reviews-app/
```

O, ya en el VPS: `bash scripts/deploy-vps.sh`.

## Primera vez (si hubiera que repetir el alta)

Esto ya está hecho. Sirve si el clon o PM2 se pierden.

1. Clonar el repo en `/var/www/devtalles.antonydev.tech/astro/08-reviews-app`.
2. Crear `.env` con `DATABASE_URL` de Neon. Git no lo sube (`.gitignore`). `chmod 600`.
3. `pnpm install --frozen-lockfile` y `pnpm build:node`.
4. Arrancar PM2 (una sola vez):

```bash
HOST=127.0.0.1 PORT=4323 pm2 start ./dist/server/entry.mjs --name 08-reviews-app
pm2 save
```

5. En nginx (`/etc/nginx/sites-available/devtalles.antonydev.tech`), el mismo patrón que `05-astro-http`. El `location ~ \.\w+$` se comería CSS, JS e imágenes si no va el `^~`:

```nginx
location = /astro/08-reviews-app {
    return 301 /astro/08-reviews-app/;
}

location ^~ /astro/08-reviews-app/ {
    proxy_pass http://127.0.0.1:4323;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
    proxy_cache_bypass $http_upgrade;
}
```

6. `nginx -t` y recargar nginx.

En producción, fijá `ASTRO_KEY` (`astro create-key`) en el entorno del proceso. Si cada build genera otra clave, los props cifrados del Server Island dejan de descifrarse.

## Qué no repetir en cada cambio

| Qué | Cuándo sí |
| --- | --- |
| Nginx | Solo si cambia la URL pública o el puerto. |
| `.env` | Solo si cambia `DATABASE_URL`. |
| `pm2 start` | Solo si el proceso no existe. El día a día es `pm2 restart`. |
| Secrets de GitHub | Solo si rota la clave SSH o cambia el host. |

## Checklist

- [ ] `git push origin main` dispara **Deploy VPS**.
- [ ] El job termina en verde y el script imprime `Deploy OK`.
- [ ] `https://devtalles.antonydev.tech/astro/08-reviews-app/` responde 200.
- [ ] `/place/1` carga CSS, imagen e island de disponibilidad.
- [ ] `05-astro-http` en el puerto `4321` sigue respondiendo.
- [ ] `.env` del VPS no está en Git.
