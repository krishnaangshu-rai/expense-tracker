
import { Router } from "express";
import { validateBody } from "../middlewares/validate.middleware.js";
import { createExpenseSchema } from "../repositories/expense.schema.js";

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
router.post(
  "/",
  validateBody(createExpenseSchema),
  createExpense
);

// PUT: Validate expense data before updating.
router.put(
  "/:id",
  validateBody(createExpenseSchema),
  updateExpense
);

// DELETE: Remove expense.
router.delete("/:id", deleteExpense);

export default router;
