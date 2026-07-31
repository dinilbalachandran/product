const ApiError = require("../utils/ApiError");

/**
 * Centralized error handler. Every controller either throws an
 * ApiError directly, or lets a Mongoose/unexpected error bubble up
 * through asyncHandler -> next(err). This middleware normalizes all
 * of them into the same { success, message, errors } JSON shape.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    let statusCode = 500;
    let message = error.message || "Internal Server Error";
    let errors = [];

    // Mongoose validation error
    if (error.name === "ValidationError") {
      statusCode = 400;
      message = "Validation failed";
      errors = Object.values(error.errors).map((e) => ({
        field: e.path,
        message: e.message,
      }));
    }

    // Mongoose invalid ObjectId
    if (error.name === "CastError") {
      statusCode = 400;
      message = `Invalid value for field '${error.path}'`;
    }

    // Mongoose duplicate key error
    if (error.code === 11000) {
      statusCode = 409;
      const field = Object.keys(error.keyValue || {})[0];
      message = field
        ? `A record with this ${field} already exists`
        : "Duplicate value error";
    }

    error = new ApiError(statusCode, message, errors);
  }

  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }

  return res.status(error.statusCode).json({
    success: false,
    message: error.message,
    errors: error.errors || [],
  });
};

module.exports = errorHandler;
