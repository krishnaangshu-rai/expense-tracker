
// Load environment variables from the .env file.
import "dotenv/config";

// Import Drizzle ORM for PostgreSQL.
import { drizzle } from "drizzle-orm/node-postgres";

// Import PostgreSQL connection pool.
import { Pool } from "pg";

// Get the database URL from .env.
const connectionString = process.env.DATABASE_URL;

// Check whether the database URL exists.
if (!connectionString) {
  throw new Error("DATABASE_URL is missing");
}

// Create a connection pool.
const pool = new Pool({
  connectionString,
});

// Initialize Drizzle with the PostgreSQL connection.
export const db = drizzle({ client: pool });

