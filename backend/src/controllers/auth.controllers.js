const { validationResult } = require("express-validator");
const asyncHandler = require("../utils/asyncHandler");
const { Auth } = require("../models/auth.models");

const signup = asyncHandler(async (req, res) => {
  // check validation error
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorsObj = {};
    errors.array().forEach((error) => {
      if (!errorsObj[error.path]) errorsObj[error.path] = error.msg;
    });

    return res.status(403).json({
      success: false,
      errors: errorsObj,
      data: null,
      message: "Validation error",
    });
  }

  // create a new user
  const { username, email, password } = req.body;

  const newUser = await Auth.create({
    username: username,
    email: email,
    password: password,
  });

  const accessToken = await newUser.generateAccessToken();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // Only use secure in production
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  };

  // send signup response
  res
    .status(201)
    .cookie("token", accessToken, options)
    .json({
      success: true,
      errors: null,
      data: {
        user: newUser,
        token: accessToken,
      },
      message: "User created successfully",
    });
});

const login = asyncHandler(async (req, res) => {
  // check validation error
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorsObj = {};
    errors.array().forEach((error) => {
      if (!errorsObj[error.path]) errorsObj[error.path] = error.msg;
    });

    return res.status(403).json({
      success: false,
      errors: errorsObj,
      data: null,
      message: "Validation error",
    });
  }

  // create new token
  const user = await Auth.findOne({ email: req.body.email });
  const accessToken = await user.generateAccessToken();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // Only use secure in production
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  };

  // send login response
  res
    .status(200)
    .cookie("token", accessToken, options)
    .json({
      success: true,
      errors: null,
      data: { user: user, token: accessToken },
      message: "User logged in",
    });
});

const logout = asyncHandler(async (req, res, next) => {
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // Only use secure in production
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  };
  // send login response
  res.status(200).clearCookie("token", options).json({
    success: true,
    errors: null,
    data: null,
    message: "User logged out",
  });
});

module.exports = {
  signup,
  login,
  logout,
};
