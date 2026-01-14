const { app } = require("./app");
const connectDB = require("./db");

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.on("error", (error) => {
      console.log(`Express error: ${error.message}`);
    });

    app.listen(PORT, () => {
      console.log(`App running -> http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log(`Error: ${error}`);
  });
