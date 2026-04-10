import express from "express";

import authRoute from "./routers/auth.router.ts";
import taskRoute from "./routers/task.router.ts";

import { connectDB } from "./db/connectDB.ts";
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import groupRoute from "./routers/group.router.ts";
import messageRoute from "./routers/message.router.ts";

declare global {
  namespace Express {
    interface Request {
      user?: any
    }
  }
}

dotenv.config()

const app = express();
app.use(express.json());
app.use(cookieParser())
const PORT = process.env.PORT;

app.use("/api/auth", authRoute);
app.use("/api/task", taskRoute);
app.use("/api/group", groupRoute);
app.use("/api/message", messageRoute);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta:🚀 http://localhost:${PORT} `);
    connectDB()
});

export default app;