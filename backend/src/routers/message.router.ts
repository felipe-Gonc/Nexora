import express from "express";
import { getMessage } from "../controller/message.controller.ts";

const messageRoute = express();

messageRoute.get("/getMessage", getMessage)

export default messageRoute;