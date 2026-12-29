import { Request, Response } from "express";

import {
  registerUserService,
  loginUserService,
} from "../services/authenticationService.js";

export async function registerUserController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { username, email, password } = req.body;

    const user = await registerUserService(username, email, password);

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "Username is already taken" ||
        error.message === "Email is already registered"
      ) {
        res.status(409).json({
          message: error.message,
        });
        return;
      }

      if (
        error.message === "All fields are required" ||
        error.message.startsWith("Username must") ||
        error.message.startsWith("Password must")
      ) {
        res.status(400).json({
          message: error.message,
        });
        return;
      }
    }

    res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function loginUserController(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { email, password } = req.body;

    const user = await loginUserService(email, password);

    res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "Invalid email or password" ||
        error.message === "Email and password are required"
      ) {
        res.status(401).json({
          message: error.message,
        });
        return;
      }
    }

    res.status(500).json({
      message: "Internal server error",
    });
  }
}
