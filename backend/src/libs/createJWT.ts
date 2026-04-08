import jwt from "jsonwebtoken";
import type { Response } from "express";

export const createJWT = (id: string, res: Response) => {
    const token = jwt.sign({ userId: id }, process.env.JWT_KEY as string, {expiresIn: "3h"})

    res.cookie("jwt", token, {
        httpOnly: true,
        sameSite: "none",
        maxAge: 15 * 24 * 60 * 60 * 1000
    })
}