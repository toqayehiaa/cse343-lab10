// server.js - reads the environment variables and starts the app
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const { MONGO_URI } = process.env;

if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
      console.error("MongoDB connection failed:", err.message);
      process.exit(1);
    });
} else {
  console.log("MONGO_URI is not set - running without a database");
}

app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));
