import { apiError } from "../utils/ApiError.js";
import { verifyAccessToken } from "../utils/token.js";

export const protect = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw apiError(401, "Not authorized, token missing");
  }

  const token = header.split(" ")[1];
  const payload = verifyAccessToken(token);

  req.user = { id: payload.id, role: payload.role };
  next();
};