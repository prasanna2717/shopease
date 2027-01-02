import { apiError } from "../utils/ApiError.js";

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw apiError(403, "You do not have permission to do this");
    }
    next();
  };
};