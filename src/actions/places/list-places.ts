/*
    *  --------------------------------------------------------------------  *
    *  -----  list-places.ts  --  /src/actions/places/list-places.ts  -----  *
    *  --------------------------------------------------------------------  *
 */

/** - `logger de desarrollo` */
import { createLogger } from "@antonydevtech/dev-logger";


/** - `cliente de base de datos` */
import { prisma } from "@/src/db";


/** - `logger de la consulta de lugares` */
const log = createLogger({
    scope: "list-places.ts",
});



/**
 * ----------------------------
 * -----  `listPlaces()`  -----
 * ----------------------------
 * `@async`
 * Lee todos los lugares desde Neon (action y getStaticPaths).
 */
export const listPlaces = async () => {

    //  -----  intentar leer los lugares  -----
    try {

        /** - `todos los lugares en Neon` */
        const places = await prisma.place.findMany();

        //  -----  devolver los lugares  -----
        return places;
    }

    catch (error) {

        //  -----  atrapar el error  -----
        //  -----  registrar el error en el servidor  -----
        log.error("error => ", error);

        //  -----  lanzar el mismo mensaje que la action  -----
        throw "Error getting places";
    }

};
