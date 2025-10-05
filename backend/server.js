require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");


const studentRoutes = require("./routes/studentRoutes");
const bookRoutes = require("./routes/bookRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();
app.use("/api/students", studentRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/transactions", transactionRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
