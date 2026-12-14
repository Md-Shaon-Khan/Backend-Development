const express = require("express");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

app.get("/api/tasks", async(req, res) => {
    try{
        const [tasks] = await db.execute(
            "SELECT * FROM tasks ORDER BY id DESC"
        );

        res.json(tasks);

    } catch(error){
        res.status(500).json({message: "Database error"});
    }
});

app.post("/api/tasks", async(req, res) => {
    try {
        const {title} = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }
        const [result] = await db.execute(
            "INSERT INTO tasks (title) VALUES (?)",
            [title.trim()]
        );

        res.status(201).json({
            message: "Task added successfully",
            id: result.insertId
        });
    } catch (error) {
    console.log(error);

    res.status(500).json({
        message: "Database error",
        error: error.message
    });
}
});

app.delete("/api/tasks/:id", async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM tasks WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({ message: "Task deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Database error" });
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running at http://localhost:3000");
});