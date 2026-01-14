const { body } = require("express-validator");
const { Auth } = require("../models/auth.models"); // Import your Auth model

// Async function that checks uniqueness in the database
const checkUserExistence = async (email, username) => {
  const existingUsers = await Auth.find({ $or: [{ email }, { username }] });
  return existingUsers;
};

// Validator middleware for signup
exports.signupValidation = [
  body("username")
    .trim()
    .isLength({ min: 5 })
    .withMessage("Username must be at least 5 characters long")
    .custom(async (value) => {
      const users = await checkUserExistence(null, value);
      if (users.length > 0 && users.some((user) => user.username === value)) {
        throw new Error("Username already exists");
      }
      return true;
    }),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email")
    .custom(async (value) => {
      const users = await checkUserExistence(value, null);
      if (users.length > 0 && users.some((user) => user.email === value)) {
        throw new Error("Email already exists");
      }
      return true;
    })
    .normalizeEmail(),
  body("password")
    .trim()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long")
    .matches(/\d/)
    .withMessage("Password must contain a number"),
];

// Validator middleware for login
exports.loginValidation = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),
  body("password").trim().notEmpty().withMessage("Password cannot be empty"),
];
