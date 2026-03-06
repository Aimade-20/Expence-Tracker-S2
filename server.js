// kan-importiw express framework
const express = require("express");

// kan-importiw function li katconnecti MongoDB
const connectDB = require("./config/mongodb");

// kan-creiw application dyal express
const app = express();


// had middleware kaykhalina n9raw JSON li kayji f request body
app.use(express.json());


// kanconnectiw database
connectDB();


// kan-importiw routes dyal transactions
const transactionRoutes = require("./routes/transaction.routes");

// kanst3mlo had routes
// ay request li bda b /transactions ghadi ymchi l routes li creatina
app.use("/transactions", transactionRoutes);


// port li ghadi ykhdem fih server
const PORT = 3000;


// kanstartiw server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});