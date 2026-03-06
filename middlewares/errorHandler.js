// middlewares/errorHandler.js

// had middleware kayt3amel m3a ay error jaya mn controller/service
const errorHandler = (err, req, res, next) => {

  // ila error fih statusCode kanst3mlo
  // ila makanch kan7to 500 (server error)
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    message: err.message || "Server Error"
  });
};

module.exports = errorHandler;