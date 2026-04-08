import express from "express";
import { send } from "../controller/message.controller.ts";

const taskRoute = express();

taskRoute.get("/send", send)

export default taskRoute;