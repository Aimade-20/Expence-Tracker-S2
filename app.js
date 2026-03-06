<<<<<<< HEAD
const express = require("express");

const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./Config/db");
const app = express();

connectDB();
app.use(express.json());

app.listen(3000, () => console.log("server is running on port 3000"));
=======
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
>>>>>>> malak
