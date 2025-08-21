/** @format */

const { Router } = require("express");
const {
  authMiddleware,
  adminMiddleware,
} = require("../middlewares/auth.middleware");
const { updateUser } = require("../controllers/admin.controller");

export const adminRoutes = Router();

adminRoutes.put(
  "/update-user/:userId",
  authMiddleware,
  adminMiddleware,
  updateUser
);
