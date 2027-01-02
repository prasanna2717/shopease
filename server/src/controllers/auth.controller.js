import { env } from "../config/env.js";

import { registerUser, loginUser, refreshTokens, logoutUser, getMe } from "../services/auth.service.js";
const refreshCookieOptions = {
  httpOnly: true,
  secure: env.nodeEnv === "production",
  sameSite: env.nodeEnv === "production" ? "none" : "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await registerUser({ name, email, password });
  res.status(201).json({ success: true, message: "Registered successfully", user });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const { user, accessToken, refreshToken } = await loginUser({ email, password });

  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    user,
    accessToken,
  });
};
export const refresh = async (req, res) => {
  const token = req.cookies.refreshToken;

  const { accessToken, refreshToken } = await refreshTokens(token);

  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  res.status(200).json({ success: true, accessToken });
};
export const logout = async (req, res) => {
  await logoutUser(req.cookies.refreshToken);
  res.clearCookie("refreshToken", refreshCookieOptions);
  res.status(200).json({ success: true, message: "Logged out successfully" });
};
export const me = async (req, res) => {
  const user = await getMe(req.user.id);
  res.status(200).json({ success: true, user });
};