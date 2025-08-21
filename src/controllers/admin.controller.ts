/** @format */

import { Request, Response } from "express";
const User = require("../models/User");

interface AuthRequest extends Request {
  user?: {
    id: string;
    isAdmin: boolean;
  };
}

export const updateUser = async (req: AuthRequest, res: Response) => {
  try {
    const { isAdmin, userType } = req.body;
    const { userId } = req.params;

    if (!["Normal", "Premium"].includes(userType)) {
      return res.status(400).json({ message: "Invalid userType" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isAdmin = isAdmin;
    user.userType = userType;

    await user.save();

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
