const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/users", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Users API is running");
});

module.exports = app;
