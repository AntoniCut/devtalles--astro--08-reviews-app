/*
    *  -------------------------------------------------  *
    *  -----  index.ts  --  /src/actions/index.ts  -----  *
    *  -------------------------------------------------  *
 */

/** - `action que lista los lugares` */
import { getPlaces } from "@/src/actions/places/get-places.action";


/** - `action que simula disponibilidad por id` */
import { getAvailabilityById } from "@/src/actions/places/get-availability-by-id.action";


/**
 * -------------------------
 * -----  `server {}`  -----
 * -------------------------
 * - `actions registradas en el servidor`
 */
export const server = {
    getPlaces,
    getAvailabilityById,
};
