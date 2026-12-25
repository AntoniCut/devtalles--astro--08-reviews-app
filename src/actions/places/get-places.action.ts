/*
    *  --------------------------------------------------------------------------------  *
    *  -----  get-places.action.ts  --  /src/actions/places/get-places.action.ts  -----  *
    *  --------------------------------------------------------------------------------  *
 */

/** - `logger de desarrollo` */
import { createLogger } from "@antonydevtech/dev-logger";


/** - `definición de Server Actions` */
import { defineAction } from "astro:actions";


/** - `cliente de base de datos` */
import { prisma } from "@/src/db";


/** - `logger de la action getPlaces` */
const log = createLogger({
    scope: "get-places.action.ts",
});

/**
 * ----------------------------
 * -----  `getPlaces {}`  -----
 * ----------------------------
 * - Devuelve todos los lugares desde Neon.
 */
export const getPlaces = defineAction({

    //  -----  consultar todos los lugares  -----
    handler: async () => {

        //  -----  intentar leer los lugares  -----
        try {

            /** - `todos los lugares en Neon` */
            const places = await prisma.place.findMany();

            //  -----  devolver los lugares  -----
            return places;
        }

        catch (error) {

            //  -----  si la consulta falla, registrar y lanzar el error  -----
            //  -----  si la consulta falla, registrar y lanzar  -----
            //  -----  registrar el error en el servidor  -----
            log.error("error => ", error);

            //  -----  lanzar el error de la action  -----
            throw "Error getting places";
        }

    },

});
