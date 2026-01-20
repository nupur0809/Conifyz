const express = require("express");
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

// View engine
app.set("view engine", "ejs");

// Temporary storage
const users = [];

// Home route
app.get("/", (req, res) => {
    res.render("index");
});

// Form submit route
app.post("/submit", (req, res) => {
    const { name, email, age, gender, message } = req.body;

    // Server-side validation
    if (!name || !email || !age || !gender) {
        return res.send("Validation failed: All fields are required.");
    }

    // Store data temporarily
    users.push({ name, email, age, gender, message });

    res.render("success", { name, email, age, gender, message });
});

// Start server
app.listen(3001, () => {
    console.log("Server running on port 3001");
});
