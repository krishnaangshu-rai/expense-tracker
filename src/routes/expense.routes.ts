
import { Router } from "express";

import {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expense.controller.js";

const router = Router();

// GET: Fetch all expenses.
router.get("/", getAllExpenses);

// GET: Fetch one expense.
router.get("/:id", getExpenseById);

// POST: Create expense.
router.post("/", createExpense);

// PUT: Update expense.
router.put("/:id", updateExpense);

// DELETE: Remove expense.
router.delete("/:id", deleteExpense);

export default router;
