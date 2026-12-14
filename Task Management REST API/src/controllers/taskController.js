
const Task = require("../models/taskModel");

// GET all tasks
const getAllTasks = async (req, res) => {

    const tasks = await Task.getAllTasks();

    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
};

// GET single task
const getTaskById = async (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const task = await Task.getTaskById(id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        data: task
    });
};

// POST create task
const createTask = async (req, res) => {

    const {
        title,
        description = "",
        status = "pending",
        priority = "medium"
    } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Task title is required"
        });
    }

    const validStatuses = [
        "pending",
        "in_progress",
        "completed"
    ];

    const validPriorities = [
        "low",
        "medium",
        "high"
    ];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task status"
        });
    }

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task priority"
        });
    }

    const taskId = await Task.createTask({
        title: title.trim(),
        description,
        status,
        priority
    });

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        taskId
    });
};

// PATCH update task
const updateTask = async (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const {
        title,
        description,
        status,
        priority
    } = req.body;

    const existingTask = await Task.getTaskById(id);

    if (!existingTask) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const updatedTask = {
        title: title === undefined ? existingTask.title : title,
        description: description === undefined
            ? existingTask.description
            : description,
        status: status === undefined ? existingTask.status : status,
        priority: priority === undefined
            ? existingTask.priority
            : priority
    };

    if (
        typeof updatedTask.title !== "string" ||
        !updatedTask.title.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid task title"
        });
    }

    if (
        !["pending", "in_progress", "completed"]
            .includes(updatedTask.status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid task status"
        });
    }

    if (
        !["low", "medium", "high"]
            .includes(updatedTask.priority)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid task priority"
        });
    }

    updatedTask.title = updatedTask.title.trim();

    await Task.updateTask(id, updatedTask);

    res.status(200).json({
        success: true,
        message: "Task updated successfully"
    });
};

// DELETE task
const deleteTask = async (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    const deleted = await Task.deleteTask(id);

    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Task deleted successfully"
    });
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
