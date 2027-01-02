import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { apiError } from "../utils/ApiError.js";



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