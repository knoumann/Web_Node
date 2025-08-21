/** @format */

import { routes } from "./routes/hello.routes";
import { adminRoutes } from "./routes/admin.routes";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import { sendResponse } from "./utils";
import authRouter from "./routes/auth.routes";

const express = require("express");
const cors = require("cors");

export const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);
app.use("/api", routes);

app.use("/api", routes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth",authRouter)
app.use((_, res) => {
  sendResponse(res, 404, false, "API endpoint not found, check the api again");
});
