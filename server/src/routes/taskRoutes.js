
const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const {
  taskCreateSchema,
  taskUpdateSchema,
} = require("../validators/taskValidator");

// Validate task data
const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    req.body = result.data;
    next();
  };
};

// All routes below require authentication
router.use(protect);

// Create a task
router.post("/", validate(taskCreateSchema), createTask);

// Get all tasks
router.get("/", getTasks);

// Get one task
router.get("/:id", getTaskById);

// Update a task
router.patch("/:id", validate(taskUpdateSchema), updateTask);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;
