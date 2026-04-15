import type { Request, Response } from "express";
import User from "../models/user.model.ts";
import Task from "../models/task.model.ts";

declare global {
    namespace Express {
        interface Request {
            user?: any
        }
    }
}

export const createTask = async (req: Request, res: Response) => {
    try {
        const author = await req.user.id
        const { title, description } = req.body;

        const user = await User.findById(author)

        if (user) {
            const newTask = await Task.create({
                author,
                title,
                description
            })
            
            res.status(200).json(newTask)
        } else {
            res.status(400).json({ message: "Error interno" })
        }

    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const getAllTask = async (req: Request, res: Response) => {
    try {
        const user = req.user.id

        if (!user) {
            res.status(401).json({ message: "usuario não autenticado" })
        }

        const dados = await Task.find({ author: user }).lean()
        res.status(200).json(dados)
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const getTask = async (req: Request, res: Response) => {
    try {
        const { taskId } = req.body

        const dados = await Task.findById(taskId).lean()

        res.status(200).json(dados)

    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const updateTask = async (req: Request, res: Response) => {
    try {
        const { title, description, _id } = req.body

        const updateDados = await Task.findByIdAndUpdate(
            _id,
            { title, description },
            { new: true }
        ).lean()

        if (!updateDados) {
            res.status(404).json({ message: "Task não encontrada" })
        }

        res.status(200).json(updateDados)

    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const deleteTask = async (req: Request, res: Response) => {
    try {
        const { _id } = req.body

        if (!_id) {
            res.status(400).json({ message: "id não encontrado" })
        }

        await Task.deleteOne({ _id })

        res.status(200).json({ message: "Task deletada com sucesso" })
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const processTask = async (req: Request, res: Response) => {
    try {
        const {taskId, filter} = req.body

        const task = await Task.findByIdAndUpdate(taskId,{
            progress: filter
        })

        if(!task){
            res.status(400).json({message: "task não encontrada"})
        }

        res.status(200).json({message: "task atualizada"})
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}