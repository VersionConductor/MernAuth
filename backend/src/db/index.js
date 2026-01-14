// src/db/index.js
const mongoose = require("mongoose");

const DB_URL = process.env.DB_URL;
const DB_NAME = process.env.DB_NAME;

const connectDB = async function () {
  try {
    const connectionInstance = await mongoose.connect(`${DB_URL}/${DB_NAME}`);
    console.log(
      `Mongodb connected !! host: ${connectionInstance.connection.host}`
    );
  } catch (e) {
    console.log(e.message);
    process.exit(1);
  }
};

module.exports = connectDB;
