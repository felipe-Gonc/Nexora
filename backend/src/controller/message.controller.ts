import type { Request, Response } from "express";

export const getMessage = async (req: Request, res:  Response) =>{
    res.send("Opaa")
}