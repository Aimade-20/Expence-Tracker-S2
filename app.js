const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./Config/db");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();
connectDB();
app.use(express.json());

// routes
app.use("/transactions", transactionRoutes);

// error handler
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message || "Server Error" });
});

app.listen(process.env.PORT || 3000, () => 
  console.log(`server is running on port ${process.env.PORT || 3000}`)
);