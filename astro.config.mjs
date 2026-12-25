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


//  -----  exportar la configuración de Astro  -----
export default defineConfig({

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
