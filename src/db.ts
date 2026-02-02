import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
});

export const query = <T extends Record<string, any> = Record<string, any>>(
  text: string,
  params?: any[],
) => {
  return pool.query<T>(text, params);
};
