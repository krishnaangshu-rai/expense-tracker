
import * as z from "zod";

// Create Expense validation schema.
export const createExpenseSchema = z.object({
  // Title must be a non-empty string.
  title: z.string().trim().min(1),

  // Amount must be a positive number.
  amount: z.number().positive(),

  // Category must be a non-empty string.
  category: z.string().trim().min(1),

  // Expense date must be in YYYY-MM-DD format.
  expenseDate: z.iso.date(),
});

// Generate TypeScript type from the Zod schema.
export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
