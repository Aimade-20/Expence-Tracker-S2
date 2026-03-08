const { validationResult } = require("express-validator");
const { createTransaction, getTransactions, getMonthlyStats } = require("../services/transaction");
const ApiError = require("../Utils/apiError");

// POST /transactions
const addTransaction = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const transaction = await createTransaction(req.body);
    res.status(201).json(transaction);

  } catch (error) {
    next(error);
  }
};

// GET /transactions
const getAllTransactions = async (req, res, next) => {
  try {
    const { type, category, startDate, endDate, page, limit } = req.query;

    const filters = { type, category, startDate, endDate };
    const transactions = await getTransactions(filters, Number(page), Number(limit));

    res.status(200).json(transactions);

  } catch (error) {
    next(error);
  }
};

// GET /transactions/stats
const getStats = async (req, res, next) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({ error: "month and year are required" });
    }

    const stats = await getMonthlyStats(Number(month), Number(year));
    res.status(200).json(stats);

  } catch (error) {
    next(error);
  }
};

module.exports = { addTransaction, getAllTransactions, getStats };