export function notFound(req, res, next) {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(err);
}

export function errorHandler(err, req, res, _next) {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error',
  });
}
