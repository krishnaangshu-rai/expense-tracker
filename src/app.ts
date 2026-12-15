
import express from "express";

import expenseRoutes from "./routes/expense.routes.js";

const app = express();

// Middleware to read JSON request data.
app.use(express.json());

// Root route.
app.get("/", (_req, res) => {
  res.send("Expense Tracker API is running!");
});

// Expense API routes.
app.use("/expenses", expenseRoutes);

export default app;
