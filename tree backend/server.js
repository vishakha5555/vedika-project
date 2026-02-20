const express = require("express");  // Express import
const app = express();               // App create

app.use(express.json());             // JSON data receive karne ke liye

// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// API route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend working" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
