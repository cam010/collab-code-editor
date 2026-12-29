import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";

import {
  getUserByUsernameRepository,
  getUserByEmailRepository,
  createUserRepository,
} from "../repositories/authenticationRepository.js";

export async function registerUserService(
  username: string,
  email: string,
  password: string
) {
  // Normalise user input
  username = username.trim();
  email = email.trim().toLowerCase();

  // Validate input
  if (!username || !email || !password) {
    throw new Error("All fields are required");
  }

  if (username.length < 3 || username.length > 50) {
    throw new Error("Username must be between 3 and 50 characters");
  }

  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters");
  }

  // bcrypt has a 72-byte input limit
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Password must not exceed 72 bytes");
  }

  // Check if username already exists
  const existingUsername = await getUserByUsernameRepository(username);

  if (existingUsername) {
    throw new Error("Username is already taken");
  }

  // Check if email already exists
  const existingEmail = await getUserByEmailRepository(email);

  if (existingEmail) {
    throw new Error("Email is already registered");
  }

  // Hash password
  const passwordHash = await bcrypt.hash(password, 12);

  // Generate user ID
  const id = randomUUID();

  // Create user in database
  const user = await createUserRepository(id, username, email, passwordHash);

  return user;
}


export async function loginUserService(email: string, password: string) {
  email = email.trim().toLowerCase();

  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = await getUserByEmailRepository(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
  };
}
