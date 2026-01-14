const express = require("express");
const { verifyJWT } = require("../middlewares/verify.middleware");
const { signup, login, logout } = require("../controllers/auth.controllers");
const {
  signupValidation,
  loginValidation,
} = require("../middlewares/validation.middleware");

// initilize auth routes
const authRoutes = express.Router();

// auth routes
authRoutes.post("/signup", signupValidation, signup);
authRoutes.post("/login", loginValidation, login);
authRoutes.post("/logout", verifyJWT, logout);

module.exports = authRoutes;
