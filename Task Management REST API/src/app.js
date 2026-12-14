
const express = require("express");

const app = express();

const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");

// Parse JSON request bodies
app.use(express.json());

// API routes
app.use("/api/tasks", taskRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
