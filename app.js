// app.js

// kan-importiw express
const express = require("express");

const app = express();

// kan-importiw routes
const transactionRoutes = require("./routes/transaction.routes");

// kan-importiw errorHandler
const errorHandler = require("./middlewares/errorHandler");

// bach n9raw JSON mn request body
app.use(express.json());

// kanst3mlo routes dyal transactions
app.use("/transactions", transactionRoutes);

// khas errorHandler yji f lakhir
app.use(errorHandler);

module.exports = app;