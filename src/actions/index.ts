/*
    *  -------------------------------------------------  *
    *  -----  index.ts  --  /src/actions/index.ts  -----  *
    *  -------------------------------------------------  *
 */

/** - `action que lista los lugares` */
import { getPlaces } from "@/src/actions/places/get-places.action";


/**
 * -------------------------
 * -----  `server {}`  -----
 * -------------------------
 * - `actions registradas en el servidor`
 */
export const server = {
    getPlaces,
};
