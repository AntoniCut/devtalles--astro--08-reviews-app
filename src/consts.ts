/*
    *  -------------------------------------------  *
    *  -----  consts.ts  --  /src/consts.ts  -----  *
    *  -------------------------------------------  *
 */

/**
 * --------------------------
 * -----  `withBase()`  -----
 * --------------------------
 * - Prefija una ruta con `import.meta.env.BASE_URL` (necesario en subrutas del VPS).
 * @param path - Ruta interna que empieza por `/` (ej. `/place/1`).
 * @returns Ruta absoluta incluyendo el base del proyecto.
 */
export const withBase = (path: string = "/"): string => {

    /** - `base configurado en Astro, siempre con / final` */
    const base = import.meta.env.BASE_URL.endsWith("/")
        ? import.meta.env.BASE_URL
        : `${import.meta.env.BASE_URL}/`;

    //  -----  la raíz del sitio es el propio base  -----
    if (path === "/" || path === "") {
        //  -----  devolver el base con barra final  -----
        return base;
    }

    //  -----  concatenar el base con la ruta sin barra inicial  -----
    return `${base}${path.replace(/^\//, "")}`;
};
