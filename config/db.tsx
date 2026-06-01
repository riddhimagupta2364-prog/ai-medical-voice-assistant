import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
export const db = drizzle(process.env.DATABASE_URL!);
const sql = neon(process.env.DATABASE_URL!);