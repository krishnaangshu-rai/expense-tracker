
import {
  createExpense as createExpenseRecord,
  findAllExpenses,
  findExpenseById,
  updateExpense as updateExpenseRecord,
  removeExpense,
} from "../repositories/expense.repository.js";

import type { CreateExpenseInput } from "../repositories/expense.schema.js";

// CREATE: Ask repository to save a new expense.
export async function createExpense(data: CreateExpenseInput) {
  return await createExpenseRecord(
    data.title,
    data.amount,
    data.category,
    data.expenseDate
  );
}

// READ: Get all expenses.
export async function getAllExpenses() {
  return await findAllExpenses();
}

// READ: Get one expense by ID.
export async function getExpenseById(id: number) {
  const result = await findExpenseById(id);

  if (result.length === 0) {
    return null;
  }

  return result;
}

// UPDATE: Update an existing expense.
export async function updateExpense(
  id: number,
  data: CreateExpenseInput
) {
  const result = await updateExpenseRecord(
    id,
    data.title,
    data.amount,
    data.category,
    data.expenseDate
  );

  if (result.length === 0) {
    return null;
  }

  return result;
}

// DELETE: Remove an expense.
export async function deleteExpense(id: number) {
  const result = await removeExpense(id);

  if (result.length === 0) {
    return null;
  }

  return result;
}
