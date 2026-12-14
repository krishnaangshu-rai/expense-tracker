
import { db } from "./connection.js";
import { expenses } from "./schema.js";
import { eq } from "drizzle-orm";

// CREATE: Add a new expense.
export async function addExpense(
  title: string,
  amount: number,
  category: string
) {
  return await db
    .insert(expenses)
    .values({ title, amount, category })
    .returning();
}

// READ: Get all expenses.
export async function getExpenses() {
  return await db.select().from(expenses);
}

// READ: Get one expense by ID.
export async function getExpenseById(id: number) {
  return await db
    .select()
    .from(expenses)
    .where(eq(expenses.id, id));
}

// UPDATE: Update all expense details.
export async function updateExpense(
  id: number,
  title: string,
  amount: number,
  category: string
) {
  return await db
    .update(expenses)
    .set({ title, amount, category })
    .where(eq(expenses.id, id))
    .returning();
}

// DELETE: Remove an expense.
export async function deleteExpense(id: number) {
  return await db
    .delete(expenses)
    .where(eq(expenses.id, id))
    .returning();
}
