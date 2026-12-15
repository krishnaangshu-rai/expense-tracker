
import {
  pgTable,
  serial,
  varchar,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";

// Create expenses table
export const expenses = pgTable("expenses", {
  // Unique ID for every expense
  id: serial("id").primaryKey(),

  // Name or title of the expense
  title: varchar("title", { length: 255 }).notNull(),

  // Expense amount in rupees
  amount: integer("amount").notNull(),

  // Expense category (Food, Travel, Shopping, etc.)
  category: varchar("category", { length: 100 }).notNull(),

  // Date when the expense was created
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

