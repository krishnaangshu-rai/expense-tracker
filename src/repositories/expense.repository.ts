
import { db } from "./connection.js";
import { expenses } from "./schema.js";
import { eq } from "drizzle-orm";

// CREATE: Insert a new expense into the database.
export async function createExpense(
  title: string,
  amount: number,
  category: string,
  expenseDate: string
) {
  return await db
    .insert(expenses)
    .values({ title, amount, category, expenseDate })
    .returning();
}

// READ: Get all expenses from the database.
export async function findAllExpenses() {
  return await db.select().from(expenses);
}

// READ: Get one expense using its ID.
export async function findExpenseById(id: number) {
  return await db
    .select()
    .from(expenses)
    .where(eq(expenses.id, id));
}

// UPDATE: Update an expense using its ID.
export async function updateExpense(
  id: number,
  title: string,
  amount: number,
  category: string,
  expenseDate: string
) {
  return await db
    .update(expenses)
    .set({ title, amount, category, expenseDate })
    .where(eq(expenses.id, id))
    .returning();
}

// DELETE: Remove an expense using its ID.
export async function removeExpense(id: number) {
  return await db
    .delete(expenses)
    .where(eq(expenses.id, id))
    .returning();
}
