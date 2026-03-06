// controllers/transaction.controller.js

// kan-importiw service (had service kaykhdem bih zamilk)
const transactionService = require("../services/transaction.service");


// CREATE transaction
exports.createTransaction = async (req, res, next) => {
  try {

    // kan3yto l service bach tcreate transaction
    const result = await transactionService.createTransaction(req.body);

    // kanrj3o response 201 (created)
    res.status(201).json(result);

  } catch (error) {

    // ila wa93 error kanmchiw l errorHandler
    next(error);
  }
};


// GET transactions
exports.getTransactions = async (req, res, next) => {
  try {

    // kan3yto l service w kan3tiwh filters (req.query)
    const result = await transactionService.getTransactions(req.query);

    // kanrj3o data
    res.json(result);

  } catch (error) {
    next(error);
  }
};


// GET monthly stats
exports.getMonthlyStats = async (req, res, next) => {
  try {

    // kan3yto l service bach y7seb stats dyal daz month
    const result = await transactionService.getMonthlyStats(req.query);

    res.json(result);

  } catch (error) {
    next(error);
  }
};