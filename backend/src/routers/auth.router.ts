import express from "express";
import { check, login, logout, signin } from "../controller/auth.controller.ts";
import { ProtectedRoute } from "../middleware/protectedRoute.ts";

const authRoute = express()

authRoute.post("/sign", signin)
authRoute.post("/login", login)
authRoute.post("/logout", logout)
authRoute.get("/check", ProtectedRoute, check)

export default authRoute;