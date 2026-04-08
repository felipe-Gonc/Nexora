import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import User from "../models/user.model.ts"

interface JwtPayload {
  userId: string
}

export const ProtectedRoute = async (req: Request, res: Response, next: NextFunction ) => {
  try {
    const token = req.cookies?.jwt

    if (!token) {
      return res.status(401).json({ message: "acesso negado" })
    }

    const decoded = jwt.verify(token,process.env.JWT_KEY as string) as JwtPayload

    const user = await User.findById(decoded.userId).select("-password")

    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" })
    }

    req.user = user

    next()
  } catch (error) {
    return res.status(401).json({
      message: (error as Error).message
    })
  }
}

