import express from "express";

import authRoute from "./routers/auth.router.ts";
import taskRoute from "./routers/task.router.ts";

import { connectDB } from "./db/connectDB.ts";
import dotenv from "dotenv"
import type { TypeUser } from "./type/TypeUser.ts";
import cookieParser from "cookie-parser"

declare global {
  namespace Express {
    interface Request {
      user?: TypeUser
    }
  }
}

dotenv.config()

const app = express();
app.use(express.json());
app.use(cookieParser())
const PORT = process.env.PORT;

app.use("/api/auth", authRoute);
app.use("/api/message", taskRoute);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta:🚀 http://localhost:${PORT} `);
    connectDB()
});

export default app;