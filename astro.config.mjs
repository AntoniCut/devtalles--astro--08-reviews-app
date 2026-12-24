/*
    *  -----------------------------------------------------  *
    *  -----  astro.config.mjs  --  /astro.config.mjs  -----  *
    *  -----------------------------------------------------  *
 */

// @ts-check

/** - `plugin de Tailwind para Vite` */
import tailwindcss from "@tailwindcss/vite";


/** - `ayudante de configuración de Astro` */
import { defineConfig } from "astro/config";


//  -----  exportar la configuración de Astro  -----
export default defineConfig({

    /** - `plugins de Vite` */
    vite: {
        plugins: [tailwindcss()],
    },

});
