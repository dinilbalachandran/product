const { validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");

/**
 * Runs after a set of express-validator check(...) chains.
 * If any validation failed, collects the messages and forwards a
 * single 400 ApiError to the centralized error handler.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formatted = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return next(ApiError.badRequest("Validation failed", formatted));
  }

  next();
};

module.exports = validate;
