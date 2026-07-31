/**
 * Standard shape for every successful response in the API:
 * {
 *   success: true,
 *   message: "...",
 *   data: {...} | [...] | null,
 *   count: <optional, present for list endpoints>
 * }
 */
class ApiResponse {
  constructor(statusCode, message, data = null, count) {
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
    if (typeof count === "number") {
      this.count = count;
    }
  }

  send(res, statusCode = 200) {
    return res.status(statusCode).json(this);
  }
}

module.exports = ApiResponse;
