const express = require("express");   // 1️⃣ import express
const app = express();                // 2️⃣ create app
const port = 3000;

// 3️⃣ middleware
app.use(express.json());

// 4️⃣ database connection
require("./db");

// 5️⃣ routes
app.use("/api/auth", require("./routes/auth"));

// 6️⃣ auth middleware
const auth = require("./middleware/auth");

// 7️⃣ protected route
app.get("/api/profile", auth, (req, res) => {
  res.json({
    message: "This is protected",
    userId: req.user.id
  });
});

// 8️⃣ start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
