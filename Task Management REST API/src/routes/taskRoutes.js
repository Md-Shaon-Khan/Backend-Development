
const express = require("express");

const router = express.Router();

const taskController = require("../controllers/taskController");
const asyncHandler = require("../middleware/asyncHandler");

// GET all tasks
router.get(
    "/",
    asyncHandler(taskController.getAllTasks)
);

// GET single task
router.get(
    "/:id",
    asyncHandler(taskController.getTaskById)
);

// POST create task
router.post(
    "/",
    asyncHandler(taskController.createTask)
);

// PATCH update task
router.patch(
    "/:id",
    asyncHandler(taskController.updateTask)
);

// DELETE task
router.delete(
    "/:id",
    asyncHandler(taskController.deleteTask)
);

module.exports = router;
