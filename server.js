import app from "./src/app.js";
import dotenv from "dotenv";
import { connectDB } from "./src/db/db.js";
dotenv.config();

async function startServer() {
  await connectDB();

  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}
startServer()