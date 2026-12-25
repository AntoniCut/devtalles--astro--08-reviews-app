/*
    *  --------------------------------------------------------------------------------------------------------  *
    *  -----  get-availability-by-id.action.ts  --  /src/actions/places/get-availability-by-id.action.ts  -----  *
    *  --------------------------------------------------------------------------------------------------------  *
 */

/** - `definición de Server Actions` */
import { defineAction } from "astro:actions";


/** - `validador Zod empaquetado por Astro` */
import { z } from "astro/zod";


/**
 * --------------------------------------
 * -----  `getAvailabilityById {}`  -----
 * --------------------------------------
 * - Simula la disponibilidad de un lugar (delay de 3 s).
 */
export const getAvailabilityById = defineAction({

    //  -----  aceptar el id como json  -----
    accept: "json",

    //  -----  validar que el id sea un string  -----
    input: z.string(),

    //  -----  simular cupo con un delay intencional  -----
    handler: async (placeId) => {

        //  -----  demorar 3 segundos a propósito  -----
        await new Promise((resolve) => setTimeout(resolve, 3000));

        /** - `si el lugar tiene cupo (aleatorio)` */
        const isAvailable = Math.random() > 0.5;

        /** - `cantidad aleatoria de espacios (1 a 10)` */
        const spotsAvailable = Math.floor(Math.random() * 10) + 1;

        /** - `texto según disponibilidad y plural` */
        let message = "No hay espacios disponibles";

        //  -----  si hay cupo, armar el mensaje  -----
        if (isAvailable) {
            //  -----  plural o singular según la cantidad  -----
            message =
                spotsAvailable > 1
                    ? `${spotsAvailable} espacios disponible`
                    : `1 espacio disponible`;
        }

        //  -----  devolver id, cupo y mensaje  -----
        return {
            id: placeId,
            isAvailable: isAvailable,
            spotsAvailable: spotsAvailable,
            message: message,
        };

    },

});
