
import type { Request, Response } from "express";

import {
  createExpense as createExpenseService,
  getAllExpenses as getAllExpensesService,
  getExpenseById as getExpenseByIdService,
  updateExpense as updateExpenseService,
  deleteExpense as deleteExpenseService,
} from "../services/expense.service.js";

import { createExpenseSchema } from "../repositories/expense.schema.js";

// GET: Fetch all expenses.
export async function getAllExpenses(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const expenses = await getAllExpensesService();

    res.status(200).json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
}

// GET: Fetch one expense by ID.
export async function getExpenseById(
  req: Request,
  res: Response
): Promise<void> {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ message: "Invalid expense ID" });
    return;
  }

  try {
    const expense = await getExpenseByIdService(id);

    if (expense === null) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    res.status(200).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch expense" });
  }
}

// POST: Create a new expense.
export async function createExpense(
  req: Request,
  res: Response
): Promise<void> {
  // Validate incoming request data using Zod.
  const validation = createExpenseSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: "Invalid expense data",
      errors: validation.error.issues,
    });
    return;
  }

  try {
    // Send validated data to the Service.
    const expense = await createExpenseService(validation.data);

    res.status(201).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add expense" });
  }
}

// PUT: Update an existing expense.
export async function updateExpense(
  req: Request,
  res: Response
): Promise<void> {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ message: "Invalid expense ID" });
    return;
  }

  // Validate updated expense data using Zod.
  const validation = createExpenseSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      message: "Invalid expense data",
      errors: validation.error.issues,
    });
    return;
  }

  try {
    const expense = await updateExpenseService(id, validation.data);

    if (expense === null) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    res.status(200).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update expense" });
  }
}

// DELETE: Remove an expense.
export async function deleteExpense(
  req: Request,
  res: Response
): Promise<void> {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ message: "Invalid expense ID" });
    return;
  }

  try {
    const expense = await deleteExpenseService(id);

    if (expense === null) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    res.status(200).json(expense);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete expense" });
  }
}
