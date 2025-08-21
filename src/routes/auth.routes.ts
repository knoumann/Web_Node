const express = require("express");
import { login, signup } from "../controllers/auth.controller";


const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);

export default authRouter;
