/** @format */
import { NextFunction, Request, Response } from "express";
const User = require("../models/User");

interface AuthRequest extends Request {
  user?: {
    id: string;
    isAdmin: boolean;
  };
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.body.loggedInUser;

    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    req.user = { id: user.id, isAdmin: user.isAdmin };
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid User" });
  }
};

export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: "Access Forbidden: Admins only" });
  }
  next();
};
