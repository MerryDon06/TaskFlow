
const express = require("express");

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const {
  registerSchema,
  loginSchema,
} = require("../validators/authValidator");

const router = express.Router();

// Validate request data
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

// Registration endpoint
router.post(
  "/register",
  validate(registerSchema),
  registerUser
);

// Login endpoint
router.post(
  "/login",
  validate(loginSchema),
  loginUser
);

module.exports = router;
