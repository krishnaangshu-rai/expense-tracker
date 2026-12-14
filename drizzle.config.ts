
/// <reference types="node" />

// Load environment variables from .env
import "dotenv/config";

// Import process directly from Node.js
import process from "node:process";

// Import Drizzle configuration helper
import { defineConfig } from "drizzle-kit";

// Drizzle Kit configuration
export default defineConfig({
  // Location of our database schema
  schema: "./src/db/schema.ts",

  // Folder for generated migration files
  out: "./drizzle",

  // Database type
  dialect: "postgresql",

  // Database connection details
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
