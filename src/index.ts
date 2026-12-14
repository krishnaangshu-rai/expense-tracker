
import {
  addExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
} from "./db/expense-queries.js";

async function main() {
  try {
    // CREATE: Add expense.
    const newExpense = await addExpense("Coffee", 150, "Food");
    console.log("Added:", newExpense);

    // READ ALL: Get all expenses.
    const allExpenses = await getExpenses();
    console.log("All Expenses:", allExpenses);

    // READ ONE: Get expense by ID.
    const singleExpense = await getExpenseById(newExpense[0].id);
    console.log("Single Expense:", singleExpense);

    // UPDATE: Change title, amount and category.
    const updatedExpense = await updateExpense(
      newExpense[0].id,
      "Updated Coffee",
      200,
      "Drinks"
    );
    console.log("Updated:", updatedExpense);

    // DELETE: Remove expense.
    const deletedExpense = await deleteExpense(newExpense[0].id);
    console.log("Deleted:", deletedExpense);

  } catch (error) {
    console.error("Error:", error);
  }
}

main();
