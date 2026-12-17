
import "./style.css";

// Expenses loaded from the backend.
let expenses = [];

// Track the expense currently being edited.
let editingExpenseId = null;

// Store active filter values.
let searchTerm = "";
let selectedCategory = "all";
let minAmount = "";
let maxAmount = "";

// Prevent user-entered text from being interpreted as HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return characters[character];
  });
}

// Convert backend expense data into frontend format.
function formatExpense(expense) {
  const expenseDate =
    expense.expenseDate ||
    expense.expense_date ||
    expense.createdAt ||
    expense.created_at;

  return {
    id: expense.id,
    title: expense.title,
    category: expense.category,
    amount: Number(expense.amount),

    // Keep date in YYYY-MM-DD format.
    date: expenseDate ? String(expenseDate).slice(0, 10) : "",
  };
}

// Fetch expenses from backend.
async function loadExpenses() {
  try {
    const response = await fetch("/expenses");

    if (!response.ok) {
      throw new Error("Failed to fetch expenses.");
    }

    const data = await response.json();

    expenses = data.map(formatExpense);

    renderDashboard();
  } catch (error) {
    console.error("Error loading expenses:", error);

    document.querySelector("#app").innerHTML = `
      <p style="padding: 30px; color: #ff7777;">
        Could not load expenses. Please check your backend.
      </p>
    `;
  }
}

// Create a new expense.
async function createExpense(expenseData) {
  const response = await fetch("/expenses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    throw new Error("Failed to create expense.");
  }

  await loadExpenses();
}

// Update an existing expense.
async function updateExpense(id, expenseData) {
  const response = await fetch(`/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    throw new Error("Failed to update expense.");
  }

  await loadExpenses();
}

// Delete an expense.
async function deleteExpense(id) {
  const shouldDelete = confirm(
    "Are you sure you want to delete this expense?"
  );

  if (!shouldDelete) {
    return;
  }

  try {
    const response = await fetch(`/expenses/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete expense.");
    }

    if (editingExpenseId === id) {
      editingExpenseId = null;
    }

    await loadExpenses();

    alert("Expense deleted successfully!");
  } catch (error) {
    console.error("Error deleting expense:", error);
    alert(error.message);
  }
}

// Load an existing expense into the form.
function editExpense(id) {
  const expense = expenses.find((item) => item.id === id);

  if (!expense) {
    return;
  }

  editingExpenseId = id;

  document.querySelector("#title").value = expense.title;
  document.querySelector("#category").value = expense.category;
  document.querySelector("#amount").value = expense.amount;
  document.querySelector("#date").value = expense.date;

  document.querySelector("#form-title").textContent = "Edit Expense";
  document.querySelector("#submit-btn").textContent = "Update Expense";
  document.querySelector("#cancel-btn").style.display = "block";

  document.querySelector(".add-expense").scrollIntoView({
    behavior: "smooth",
  });
}

// Cancel editing.
function cancelEdit() {
  editingExpenseId = null;
  renderDashboard();
}

// Display expenses after applying filters and sorting.
function renderExpenseTable() {
  const tableBody = document.querySelector("#expense-table-body");

  const minimum = minAmount === "" ? null : Number(minAmount);
  const maximum = maxAmount === "" ? null : Number(maxAmount);

  // Apply search, category and amount filters.
  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" ||
      String(expense.category).trim().toLowerCase() ===
        selectedCategory.trim().toLowerCase();

    const matchesMinimum =
      minimum === null || expense.amount >= minimum;

    const matchesMaximum =
      maximum === null || expense.amount <= maximum;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinimum &&
      matchesMaximum
    );
  });

  // Sort by date: newest date first.
  // YYYY-MM-DD strings can be compared directly.
  filteredExpenses.sort((a, b) => {
    return (b.date || "").localeCompare(a.date || "");
  });

  // Show message when no expenses match.
  if (filteredExpenses.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5">No expenses found.</td>
      </tr>
    `;

    return;
  }

  // Display matching expenses.
  tableBody.innerHTML = filteredExpenses.map((expense) => `
    <tr>
      <td>${escapeHTML(expense.title)}</td>

      <td>${escapeHTML(expense.category)}</td>

      <td>
        ${
          expense.date
            ? new Date(expense.date + "T00:00:00").toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                }
              )
            : "-"
        }
      </td>

      <td>Rs. ${expense.amount.toLocaleString("en-IN")}</td>

      <td>
        <button
          class="edit-btn"
          data-id="${expense.id}"
        >
          Edit
        </button>

        <button
          class="delete-btn"
          data-id="${expense.id}"
        >
          Delete
        </button>
      </td>
    </tr>
  `).join("");

  // Attach Edit button events.
  document.querySelectorAll(".edit-btn").forEach((button) => {
    button.addEventListener("click", () => {
      editExpense(Number(button.dataset.id));
    });
  });

  // Attach Delete button events.
  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", () => {
      deleteExpense(Number(button.dataset.id));
    });
  });
}

// Render the complete dashboard.
function renderDashboard() {
  // Calculate total expenses.
  const totalExpenses = expenses.length;

  // Calculate total amount spent.
  const totalSpent = expenses.reduce((total, expense) => {
    return total + expense.amount;
  }, 0);

  // Get current date.
  const today = new Date();

  // Calculate this month's expenses.
  const thisMonthTotal = expenses
    .filter((expense) => {
      if (!expense.date) {
        return false;
      }

      const expenseDate = new Date(expense.date + "T00:00:00");

      return (
        expenseDate.getMonth() === today.getMonth() &&
        expenseDate.getFullYear() === today.getFullYear()
      );
    })
    .reduce((total, expense) => {
      return total + expense.amount;
    }, 0);

  const app = document.querySelector("#app");

  // Render dashboard HTML.
  app.innerHTML = `
    <div class="dashboard">

      <!-- Sidebar -->
      <aside class="sidebar">
        <h2 class="logo">Expense Tracker</h2>

        <nav>
          <a href="#" class="active">Dashboard</a>
          <a href="#">Expenses</a>
          <a href="#">Add Expense</a>
        </nav>
      </aside>

      <!-- Main content -->
      <main class="main-content">

        <header class="header">
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your expense overview.</p>
        </header>

        <!-- Summary cards -->
        <section class="summary-cards">

          <div class="summary-card">
            <p>Total Expenses</p>
            <h2>${totalExpenses}</h2>
          </div>

          <div class="summary-card">
            <p>Total Spent</p>
            <h2>Rs. ${totalSpent.toLocaleString("en-IN")}</h2>
          </div>

          <div class="summary-card">
            <p>This Month</p>
            <h2>Rs. ${thisMonthTotal.toLocaleString("en-IN")}</h2>
          </div>

        </section>

        <!-- Add or Edit Expense Form -->
        <section class="add-expense">

          <h2 id="form-title">Add New Expense</h2>

          <form id="expense-form">

            <div class="form-group">
              <label for="title">Expense Title</label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="e.g. Groceries"
                required
              />
            </div>

            <div class="form-group">
              <label for="category">Category</label>

              <select id="category" name="category" required>
                <option value="">Select Category</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Health">Health</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div class="form-group">
              <label for="amount">Amount (Rs.)</label>
              <input
                type="number"
                id="amount"
                name="amount"
                placeholder="e.g. 2500"
                min="1"
                step="0.01"
                required
              />
            </div>

            <div class="form-group">
              <label for="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                required
              />
            </div>

            <button type="submit" id="submit-btn">
              Add Expense
            </button>

            <button
              type="button"
              id="cancel-btn"
              style="display: none;"
            >
              Cancel Edit
            </button>

          </form>
        </section>

        <!-- Recent Expenses -->
        <section class="recent-expenses">

          <div class="section-header">
            <h2>Recent Expenses</h2>
            <a href="#">View All</a>
          </div>

          <!-- Search by title -->
          <div class="search-container">
            <input
              type="text"
              id="search-expense"
              placeholder="Search expenses by title..."
              value="${escapeHTML(searchTerm)}"
            />
          </div>

          <!-- Category filter -->
          <div class="filter-container">
            <select id="category-filter">
              <option value="all">All Categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Utilities">Utilities</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <!-- Minimum and maximum amount filters -->
          <div class="amount-filter-container">

            <input
              type="number"
              id="min-amount"
              placeholder="Minimum Amount"
              min="0"
              step="0.01"
              value="${escapeHTML(minAmount)}"
            />

            <input
              type="number"
              id="max-amount"
              placeholder="Maximum Amount"
              min="0"
              step="0.01"
              value="${escapeHTML(maxAmount)}"
            />

          </div>

          <!-- Expenses table -->
          <div class="table-container">

            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody id="expense-table-body"></tbody>

            </table>

          </div>
        </section>

      </main>
    </div>
  `;

  // Restore the selected category after dashboard re-render.
  const categoryFilter = document.querySelector("#category-filter");
  categoryFilter.value = selectedCategory;

  // Restore amount filter values.
  document.querySelector("#min-amount").value = minAmount;
  document.querySelector("#max-amount").value = maxAmount;

  // Display expense table.
  renderExpenseTable();

  // Handle Add and Edit form submission.
  const expenseForm = document.querySelector("#expense-form");

  expenseForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(expenseForm);

    // Collect all expense details.
    const expenseData = {
      title: formData.get("title").trim(),
      category: formData.get("category"),
      amount: Number(formData.get("amount")),
      expenseDate: formData.get("date"),
    };

    // Validate form data.
    if (
      !expenseData.title ||
      !expenseData.category ||
      !expenseData.expenseDate ||
      !Number.isFinite(expenseData.amount) ||
      expenseData.amount <= 0
    ) {
      alert("Please enter valid expense details.");
      return;
    }

    try {
      if (editingExpenseId !== null) {
        await updateExpense(editingExpenseId, expenseData);

        editingExpenseId = null;

        alert("Expense updated successfully!");
      } else {
        await createExpense(expenseData);

        alert("Expense added successfully!");
      }
    } catch (error) {
      console.error("Error saving expense:", error);
      alert(error.message || "Could not save expense.");
    }
  });

  // Search expenses by title.
  const searchInput = document.querySelector("#search-expense");

  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.toLowerCase().trim();

    renderExpenseTable();
  });

  // Filter expenses when category changes.
  categoryFilter.addEventListener("change", () => {
    selectedCategory = categoryFilter.value;

    renderExpenseTable();
  });

  // Filter by minimum amount.
  const minAmountInput = document.querySelector("#min-amount");

  minAmountInput.addEventListener("input", () => {
    minAmount = minAmountInput.value;

    renderExpenseTable();
  });

  // Filter by maximum amount.
  const maxAmountInput = document.querySelector("#max-amount");

  maxAmountInput.addEventListener("input", () => {
    maxAmount = maxAmountInput.value;

    renderExpenseTable();
  });

  // Handle Cancel Edit button.
  const cancelButton = document.querySelector("#cancel-btn");

  cancelButton.addEventListener("click", cancelEdit);
}

// Load expenses when the application starts.
loadExpenses();
