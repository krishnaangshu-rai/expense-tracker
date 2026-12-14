
import express from "express";

import {
  addExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
} from "./db/expense-queries.js";

const app = express();

// Read JSON data from Postman.
app.use(express.json());

// ROOT: Check API.
app.get("/", (req, res) => {
  res.send("Expense Tracker API is running!");
});

// GET: Fetch all expenses.
app.get("/expenses", async (req, res) => {
  try {
    const result = await getExpenses();
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
});

// GET: Fetch one expense.
app.get("/expenses/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const result = await getExpenseById(id);

    if (result.length === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch expense" });
  }
});

// POST: Create expense.
app.post("/expenses", async (req, res) => {
  try {
    const { title, amount, category } = req.body ?? {};

    if (
      typeof title !== "string" || !title.trim() ||
      typeof category !== "string" || !category.trim() ||
      typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0
    ) {
      return res.status(400).json({
        message: "Valid title, amount and category are required",
      });
    }

    const result = await addExpense(title.trim(), amount, category.trim());

    res.status(201).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add expense" });
  }
});

// PUT: Update all expense details.
app.put("/expenses/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, amount, category } = req.body ?? {};

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    if (
      typeof title !== "string" || !title.trim() ||
      typeof category !== "string" || !category.trim() ||
      typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0
    ) {
      return res.status(400).json({
        message: "Valid title, amount and category are required",
      });
    }

    const result = await updateExpense(
      id,
      title.trim(),
      amount,
      category.trim()
    );

    if (result.length === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update expense" });
  }
});

// DELETE: Remove expense.
app.delete("/expenses/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const result = await deleteExpense(id);

    if (result.length === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete expense" });
  }
});

// Start server.
app.listen(3000, () => {
  console.log("Expense Tracker API running at http://localhost:3000");
});
