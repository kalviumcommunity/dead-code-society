/**
 * Base custom error class for application errors.
 * @extends Error
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    this.name = this.constructor.name
  }
}

/**
 * Error class for 404 Not Found.
 * @extends AppError
 */
class NotFoundError extends AppError { constructor(m) { super(m, 404) } }

/**
 * Error class for 401 Unauthorized.
 * @extends AppError
 */
class UnauthorizedError extends AppError { constructor(m) { super(m, 401) } }

/**
 * Error class for 409 Conflict.
 * @extends AppError
 */
class ConflictError extends AppError { constructor(m) { super(m, 409) } }

module.exports = {
  AppError,
  NotFoundError,
  UnauthorizedError,
  ConflictError
};
