const Transaction = require("../Models/transactionModel");

const checkBalance = async (req, res, next) => {
  try {
    if (req.body.type !== "expense") {
      return next();
    }

    const incomeAgg = await Transaction.aggregate([
      { $match: { type: "income" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const expenseAgg = await Transaction.aggregate([
      { $match: { type: "expense" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalIncome = incomeAgg[0] ? incomeAgg[0].total : 0;
    const totalExpense = expenseAgg[0] ? expenseAgg[0].total : 0;
    const balance = totalIncome - totalExpense;

    if (req.body.amount > balance) {
      return res.status(400).json({ error: "Solde insuffisant" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = checkBalance;