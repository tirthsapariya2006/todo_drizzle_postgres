import postgres from "postgres";
import * as schema from "./schema.js";
import { drizzle } from "drizzle-orm/postgres-js";


const query = postgres(process.env.DATABASE_URL!);
export const db = drizzle(query, { schema }) 