
/// <reference types="node" />

import "dotenv/config";
import process from "node:process";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  // Correct location of our database schema
  schema: "./src/repositories/schema.ts",

  // Generated migration files
  out: "./drizzle",

  // Database type
  dialect: "postgresql",

  // Database connection details
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
