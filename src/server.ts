
import app from "./app.js";

// Server port.
const PORT = 3000;

// Start the server.
app.listen(PORT, () => {
  console.log(`Expense Tracker API running at http://localhost:${PORT}`);
});
