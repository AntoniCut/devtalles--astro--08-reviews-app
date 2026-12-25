/*
    *  -----------------------------------------------------  *
    *  -----  astro.config.mjs  --  /astro.config.mjs  -----  *
    *  -----------------------------------------------------  *
 */

// @ts-check

/** - `adapter de Node para actions y render bajo demanda` */
import node from "@astrojs/node";


/** - `plugin de Tailwind para Vite` */
import tailwindcss from "@tailwindcss/vite";


/** - `ayudante de configuración de Astro` */
import { defineConfig } from "astro/config";


/** - `URL pública del sitio; en local no hace falta el dominio del VPS` */
const site = process.env.SITE ?? "https://devtalles.antonydev.tech";

/** - `subruta de despliegue; en local queda en la raíz` */
const base = process.env.BASE ?? "/";


//  -----  exportar la configuración de Astro  -----
export default defineConfig({

    /** - `dominio canónico del sitio` */
    site,

    /** - `prefijo de todas las rutas públicas` */
    base,

    /** - `salida estática por defecto, equivalente a hybrid en Astro 4` */
    output: "static",

    /** - `adapter de Node en modo standalone` */
    adapter: node({
        mode: "standalone",
    }),

    /** - `plugins de Vite` */
    vite: {
        plugins: [tailwindcss()],
    },

});
