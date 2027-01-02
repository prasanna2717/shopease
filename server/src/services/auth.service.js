import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { apiError } from "../utils/ApiError.js";
import { createAccessToken, createRefreshToken } from "../utils/token.js";


    export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw apiError(400, "Name, email and password are required");
  }
  if (password.length < 6) {
    throw apiError(400, "Password must be at least 6 characters");
  }

  const existing = await User.findOne({ email: email.toLowerCase() });

  if (existing) {
    throw apiError(409, "Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const { password: _, ...safeUser } = user.toObject();
  return safeUser;
};

export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw apiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) {
    throw apiError(401, "Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw apiError(401, "Invalid email or password");
  }

  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);

  user.refreshToken = refreshToken;
  await user.save();

  const { password: _, refreshToken: __, ...safeUser } = user.toObject();
  return { user: safeUser, accessToken, refreshToken };
};