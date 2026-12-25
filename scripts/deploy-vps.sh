#!/usr/bin/env bash
# ------------------------------------------------------------
# -----  deploy-vps.sh  --  /scripts/deploy-vps.sh  -----
# ------------------------------------------------------------
# Actualiza 08-reviews-app en el VPS: pull, install, build y PM2.

set -euo pipefail

#  -----  ruta del clon en el servidor  -----
APP_DIR="/var/www/devtalles.antonydev.tech/astro/08-reviews-app"

#  -----  URL local que debe responder despues del restart  -----
HEALTH_URL="http://127.0.0.1:4323/astro/08-reviews-app/"

#  -----  entrar al directorio de la app  -----
cd "$APP_DIR"

#  -----  traer el ultimo main desde GitHub  -----
git fetch origin main

#  -----  asegurar que el clon esta en main  -----
git checkout main

#  -----  si el script todavia no esta en git, quitar la copia suelta para que el pull pueda escribirla  -----
if ! git ls-files --error-unmatch scripts/deploy-vps.sh >/dev/null 2>&1; then
    #  -----  borrar la copia untracked del script de deploy  -----
    rm -f scripts/deploy-vps.sh
fi

#  -----  avanzar solo si el pull es fast-forward  -----
git pull --ff-only origin main

#  -----  instalar dependencias exactamente como el lockfile  -----
pnpm install --frozen-lockfile

#  -----  buildear con site y base del VPS  -----
pnpm build:node

#  -----  reiniciar el proceso Node en PM2  -----
pm2 restart 08-reviews-app

#  -----  esperar a que el servidor vuelva a escuchar  -----
sleep 2

#  -----  comprobar que la home responde en local  -----
curl -fsSI "$HEALTH_URL" >/dev/null

#  -----  dejar constancia en el log del deploy  -----
echo "Deploy OK: $HEALTH_URL"
