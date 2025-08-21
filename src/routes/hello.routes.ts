/** @format */

import { Router } from "express";
import { helloController } from "../controllers/hello.controller";
const {
  getUsers,
  deleteUser,
  resetPassword,
  forgotPassword,
  getProfileById,
} = require("../controllers/userController");
import { postController } from "../controllers/postController";
export const routes = Router();

routes.get("/hello", helloController.getHello);

routes.get("/users", getUsers);
routes.delete("/users/:id", deleteUser);
routes.post("/forgot-password", forgotPassword);
routes.post("/reset-password", resetPassword);
routes.get("/posts", postController.getPosts);
routes.post("/createPost", postController.createPost); //This is used for temporary purpose
routes.get("/profile/:id", getProfileById); //Get profile
