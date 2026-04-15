import express from "express";
import { getMessage, sendMessage } from "../controller/message.controller.ts";
import { ProtectedRoute } from "../middleware/protectedRoute.ts";



const messageRoute = express();

messageRoute.get("/:id",ProtectedRoute, getMessage)
messageRoute.post("/send/:id",ProtectedRoute, sendMessage)

export default messageRoute;