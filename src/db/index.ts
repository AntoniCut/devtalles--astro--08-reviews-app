/*
    *  ---------------------------------------------  *
    *  -----  index.ts  --  /src/db/index.ts  -----  *
    *  ---------------------------------------------  *
 */

/** - `cliente ORM de Prisma` */
import { PrismaClient } from "@prisma/client";


/** - `instancia exportada para consultas a Neon` */
export const prisma = new PrismaClient();
