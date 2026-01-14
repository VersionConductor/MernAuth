// src/app.js
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// load environment variable
// const dotenv = require("dotenv");
// dotenv.config();

const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN;

// initilize app
const app = express();

// global middlewares
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: `${ALLOW_ORIGIN}`,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// logging middlewares
app.use((req, res, next) => {
  console.log(`${req.method} - ${req.url}`);
  next();
});

// route middlewares
const authRoutes = require("./routes/auth.routes");

app.use("/api/v1/auth/user", authRoutes);

// export the app
module.exports = { app };
// ryyryr
// বব
