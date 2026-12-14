
const db = require("../config/db");

// Retrieve all tasks
const getAllTasks = async () => {

    const [rows] = await db.execute(
        "SELECT * FROM tasks ORDER BY created_at DESC"
    );

    return rows;
};

// Retrieve one task
const getTaskById = async (id) => {

    const [rows] = await db.execute(
        "SELECT * FROM tasks WHERE id = ?",
        [id]
    );

    return rows[0];
};

// Create a task
const createTask = async (task) => {

    const { title, description, status, priority } = task;

    const [result] = await db.execute(
        `INSERT INTO tasks
        (title, description, status, priority)
        VALUES (?, ?, ?, ?)`,
        [title, description, status, priority]
    );

    return result.insertId;
};

// Update a task
const updateTask = async (id, task) => {

    const { title, description, status, priority } = task;

    const [result] = await db.execute(
        `UPDATE tasks
        SET title = ?,
            description = ?,
            status = ?,
            priority = ?
        WHERE id = ?`,
        [title, description, status, priority, id]
    );

    return result.affectedRows;
};

// Delete a task
const deleteTask = async (id) => {

    const [result] = await db.execute(
        "DELETE FROM tasks WHERE id = ?",
        [id]
    );

    return result.affectedRows;
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
