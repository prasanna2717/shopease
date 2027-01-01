import { apiError } from "../utils/ApiError.js";

export const notFound = (req, res, next) => {
  next(apiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};