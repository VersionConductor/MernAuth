// src/middlewares/verify.middleware.js
const jwt = require("jsonwebtoken");
const asyncHandler = require("../utils/asyncHandler");

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const verifyJWT = asyncHandler(async (req, res, next) => {
  // console.log(req.headers.authorization.replace("Bearer ", ""));
  // console.log(req.headers.authorization.split(" ")[1]);
  const token = req.headers.authorization.split(" ")[1] || req.cookies.token;

  if (!token) {
    res.status(403).send({ success: false, message: "No Token Provided." });
  }

  jwt.verify(token, ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) {
      res
        .status(403)
        .send({ success: false, message: "Failed to authenticate user." });
    } else {
      console.log(decoded);
      req.user = decoded;
      next();
    }
  });
});

module.exports = { verifyJWT };
