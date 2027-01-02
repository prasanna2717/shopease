import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { apiError } from "./ApiError.js";

export const createAccessToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, env.jwtAccessSecret, {
    expiresIn: env.jwtAccessExpires,
  });

export const createRefreshToken = (user) =>
  jwt.sign({ id: user._id }, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshExpires,
  });

export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, env.jwtAccessSecret);
  } catch {
    throw apiError(401, "Invalid or expired access token");
  }
};

export const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, env.jwtRefreshSecret);
  } catch {
    throw apiError(401, "Invalid or expired refresh token");
  }
};  