// validators/transaction.validator.js

// kan-importiw functions dyal express-validator
const { body, query } = require("express-validator");


// validation dyal POST transaction
exports.createTransactionValidator = [

  // title khaso maykonch khawi
  body("title")
    .notEmpty()
    .withMessage("Title is required"),

  // amount khaso ykon number w > 0
  body("amount")
    .isNumeric()
    .withMessage("Amount must be a number")
    .custom(value => value > 0)
    .withMessage("Amount must be greater than 0"),

  // type khaso income ola expense
  body("type")
    .isIn(["income", "expense"])
    .withMessage("Type must be income or expense"),

  // ila type = expense khas category tkon mojoda
  body("category")
    .if(body("type").equals("expense"))
    .notEmpty()
    .withMessage("Category is required for expense"),

  // date khaso ykon valid ISO format
  body("date")
    .isISO8601()
    .withMessage("Date must be valid")
];


//validation dyal filters f GET
exports.filtersValidator = [

  // page optional walakin ila kant khas tkon number
  query("page").optional().isNumeric(),

  // limit optional walakin ila kant khas tkon number
  query("limit").optional().isNumeric(),

  // type optional walakin ila kant khas tkon income ola expense
  query("type").optional().isIn(["income", "expense"])
];