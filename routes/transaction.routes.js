// routes/transaction.routes.js

// kan-importiw express
const express = require("express");

// kan-creiw router
const router = express.Router();

// kan-importiw controller (li fih functions dyal response)
const transactionController = require("../controllers/transaction.controller");

// kan-importiw validators
const {
  createTransactionValidator,
  filtersValidator
} = require("../validators/transaction.validator");

// middleware li kayjma3 errors dyal validation
const validateRequest = require("../middlewares/validateRequest");


//  POST /transactions
// hna kan-dirou validation 9bel ma nmchiw l controller
router.post(
  "/",
  createTransactionValidator, // validation dyal fields
  validateRequest,            // ila kayn error kayrj3 400
  transactionController.createTransaction // ila kolchi mzyan kanmchiw l controller
);


//  GET /transactions (m3a filters w pagination)
router.get(
  "/",
  filtersValidator,           // validation dyal query params
  validateRequest,
  transactionController.getTransactions
);


//  GET /transactions/stats
// hna ma drnach validation bach nb9aw simple
router.get(
  "/stats",
  transactionController.getMonthlyStats
);

// kan-exportiw router bach nst3mloh f app.js
module.exports = router;