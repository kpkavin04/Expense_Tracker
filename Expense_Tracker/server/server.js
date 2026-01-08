require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authMiddleware = require("./middleware/authMiddleware");
const transactionRoutes = require("./routes/transactionRoutes");
const authRoutes = require("./routes/authRoutes")
const analyticsRoutes = require("./routes/analyticsRoutes");


const app = express();

// connecting to MongoDb
connectDB()

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use("/auth", authRoutes)
app.use("/transactions", authMiddleware, transactionRoutes);
app.use("/analytics", authMiddleware, analyticsRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
