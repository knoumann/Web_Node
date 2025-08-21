import { app } from "./src/app";

const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

export const TOKEN_SECRET = "secret";
const PORT = process.env.PORT || 3000;
const MONGO_URI =
  "mongodb+srv://noumancourse:GjdmnD8VrYgVxz6M@clusterone.nrdtscm.mongodb.net/";
// console.log("🚀 ~ MONGO_URI:", process.env.MONGO_URI);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Database Connected");
  })
  .catch((error) => {
    console.log("error > ", error);
  });
