/*
    *  --------------------------------------------------------------------------------  *
    *  -----  get-places.action.ts  --  /src/actions/places/get-places.action.ts  -----  *
    *  --------------------------------------------------------------------------------  *
 */

/** - `consulta compartida de lugares` */
import { listPlaces } from "@/src/actions/places/list-places";


/** - `definición de Server Actions` */
import { defineAction } from "astro:actions";


/**
 * ----------------------------
 * -----  `getPlaces {}`  -----
 * ----------------------------
 * - Devuelve todos los lugares desde Neon.
 */
export const getPlaces = defineAction({

    //  -----  delegar en la consulta compartida  -----
    handler: async () => listPlaces(),

});
