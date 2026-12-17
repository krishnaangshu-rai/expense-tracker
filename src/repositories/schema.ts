
import {
  pgTable,
  serial,
  varchar,
  integer,
  timestamp,
  date,
} from "drizzle-orm/pg-core";

// Create expenses table
export const expenses = pgTable("expenses", {
  // Unique ID for every expense
  id: serial("id").primaryKey(),

  // Name or title of the expense
  title: varchar("title", { length: 255 }).notNull(),

  // Expense amount in rupees
  amount: integer("amount").notNull(),

  // Expense category
  category: varchar("category", { length: 100 }).notNull(),

  // Date selected by the user
  expenseDate: date("expense_date").notNull().defaultNow(),

  // Actual database record creation date
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
