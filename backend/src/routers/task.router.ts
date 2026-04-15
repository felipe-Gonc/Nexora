import express from "express";
import { createTask, deleteTask, getAllTask, getTask, processTask, updateTask } from "../controller/task.controller.ts";
import { ProtectedRoute } from "../middleware/protectedRoute.ts";

const taskRoute = express();

taskRoute.post("/createTask", ProtectedRoute, createTask)
taskRoute.get("/getAllTask", ProtectedRoute, getAllTask)
taskRoute.get("/getTask", ProtectedRoute, getTask)
taskRoute.put("/updateTask", ProtectedRoute, updateTask)
taskRoute.delete("/deleteTask", ProtectedRoute, deleteTask)
taskRoute.put("/filterTask", ProtectedRoute, processTask)

export default taskRoute;