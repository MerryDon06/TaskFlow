
const { z } = require("zod");

const taskCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Task title must contain at least 2 characters")
    .max(100, "Task title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional()
    .default(""),

  status: z
    .enum(["Pending", "In Progress", "Completed"])
    .optional()
    .default("Pending"),

  priority: z
    .enum(["Low", "Medium", "High"])
    .optional()
    .default("Medium"),

  dueDate: z.coerce.date().nullable().optional(),
});

const taskUpdateSchema = taskCreateSchema.partial();

module.exports = {
  taskCreateSchema,
  taskUpdateSchema,
};
