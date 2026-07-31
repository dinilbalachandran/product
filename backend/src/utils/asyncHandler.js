/**
 * Wraps an async route/controller function so any rejected promise
 * (thrown error) is automatically forwarded to next(), letting the
 * centralized error-handling middleware deal with it. Keeps
 * controllers free of repetitive try/catch blocks.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
