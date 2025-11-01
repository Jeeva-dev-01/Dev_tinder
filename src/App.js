const express = require("express");
const app = express();

// 1️⃣ Middleware (runs for all routes)
app.use((req, res, next) => {
  console.log("✅ Middleware executed");
  next(); // Pass control to the next route
});

// 2️⃣ Route
app.get("/one", (req, res) => {
  res.send("Welcome all");
});

// 3️⃣ Default route (for anything else)
app.use((req, res) => {
  res.send("Hello all");
});

// 4️⃣ Start server
app.listen(2345, () => {
  console.log("🚀 Server started at http://localhost:2345");
});
