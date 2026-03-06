// middlewares/validateRequest.js

// kan-importiw validationResult
const { validationResult } = require("express-validator");


// had middleware kaytcheck ila kayn chi error f validation
const validateRequest = (req, res, next) => {

  const errors = validationResult(req);

  // ila kayn errors kanrj3o 400
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array()
    });
  }

  // ila ma kayn hata error kanmchiw l next
  next();
};

module.exports = validateRequest;