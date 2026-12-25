/*
    *  -----------------------------------------------------  *
    *  -----  preview.mjs  --  /scripts/preview.mjs  -----  *
    *  -----------------------------------------------------  *
 */

import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { platform } from "node:os";
import { fileURLToPath } from "node:url";


/** @type {import("node:module").Require} - `resolver de módulos desde este script` */
const require = createRequire(import.meta.url);

/** @type {string} - `raíz del proyecto (un nivel arriba de /scripts)` */
const projectRoot = fileURLToPath(new URL("../", import.meta.url));

/** @type {number} - `puerto del preview de producción` */
const PREVIEW_PORT = 4322;

/** @type {string} - `URL local del preview` */
const previewUrl = `http://localhost:${PREVIEW_PORT}`;

/** @type {string} - `binario CLI de Astro` */
const astroBin = resolve(
    dirname(require.resolve("astro/package.json")),
    "bin",
    "astro.mjs",
);

/**
 * ----------------------------------
 * -----  `openInBrowser(url)`  -----
 * ----------------------------------
 * Abre una URL en el navegador predeterminado (el adaptador Node no usa --open).
 * @param {string} url - URL a abrir.
 * @returns {void}
 */
const openInBrowser = (url) => {

    /** @type {NodeJS.Platform} - `sistema operativo actual` */
    const os = platform();

    //  -----  elegir comando según el SO  -----
    if (os === "darwin") {
        spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
        return;
    }

    if (os === "win32") {
        spawn("cmd", ["/c", "start", "", url], {
            detached: true,
            stdio: "ignore",
        }).unref();
        return;
    }

    //  -----  abrir el navegador en Linux  -----
    spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();

};



/** @type {import("node:child_process").SpawnSyncReturns<Buffer>} - `arranque del preview en background` */
const previewRun = spawnSync(
    process.execPath,
    [astroBin, "preview", "--background", "--port", String(PREVIEW_PORT)],
    {
        cwd: projectRoot,
        stdio: "inherit",
    },
);

//  -----  propagar código de salida si falló el arranque  -----
if (previewRun.status !== 0) {
    process.exit(previewRun.status ?? 1);
}

//  -----  abrir el navegador una vez listo el servidor  -----
openInBrowser(previewUrl);
