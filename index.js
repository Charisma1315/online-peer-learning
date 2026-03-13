const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config(); // This loads your MONGO_URI from the .env file

const app = express();
const port = 5000;
// Middleware to parse JSON data sent by the user
app.use(express.json());

const doubtRoutes = require("./routes/doubtRoutes");
const userRoutes = require("./routes/userRoutes");

// Use the doubt routes
app.use("/api/doubts", doubtRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Server is up and database connection is being attempted!");
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ Could not connect to MongoDB:", err));

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
