const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { addTransaction, getAllTransactions, getStats } = require("../controllers/transaction.controller");
const checkBalance = require("../Middlewares/checkBalance");

// validation rules
const transactionValidation = [
  body("title").notEmpty().withMessage("title is required"),
  body("amount").isFloat({ gt: 0 }).withMessage("amount must be strictly positive"),
  body("type").isIn(["income", "expense"]).withMessage("type must be income or expense"),
  body("category").custom((value, { req }) => {
    if (req.body.type === "expense" && !value) {
      throw new Error("category is required for expense");
    }
    return true;
  }),
  body("date").isDate().withMessage("date is required and must be valid"),
];

// POST /transactions
router.post("/", transactionValidation, checkBalance, addTransaction);

// GET /transactions
router.get("/", getAllTransactions);

// GET /transactions/stats
router.get("/stats", getStats);

module.exports = router;