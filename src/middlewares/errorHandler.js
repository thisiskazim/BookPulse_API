function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode = error.status || 500;

  let message = error.message;

  if (error.type === "entity.parse.failed") {
    message = "Geçersiz JSON formatı.";
  }

  if (statusCode >= 500) {
    console.error(error);
    message = "Sunucu tarafında beklenmeyen bir hata oluştu.";
  }

  const response = {
    success: false,
    message: message
  };

  if (error.errors) {
    response.errors = error.errors;
  }

  res.status(statusCode).json(response);
}

module.exports = errorHandler;