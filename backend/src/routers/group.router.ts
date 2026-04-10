import express from "express";
import { addMember, createGroup, createTaskToGroup, deleteGroup } from "../controller/group.controller.ts";
import { ProtectedRoute } from "../middleware/protectedRoute.ts";

const groupRoute = express()

groupRoute.post("/createGroup",ProtectedRoute, createGroup)
groupRoute.put("/addMemberGroup",ProtectedRoute, addMember)
groupRoute.put("/taskGroup",ProtectedRoute, createTaskToGroup)
groupRoute.delete("/deleteGroup",ProtectedRoute, deleteGroup)

export default groupRoute;