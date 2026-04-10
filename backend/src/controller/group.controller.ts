import type { Request, Response } from "express";
import Group from "../models/group.model.ts";
import Task from "../models/task.model.ts";

declare global {
    namespace Express {
        interface Request {
            user?: any
        }
    }
}

export const createGroup = async (req: Request, res: Response) => {
    try {
        const { _id } = req.user.id

        if (!_id) {
            res.status(400).json({ message: "acesso negado" })
        }

        const newGroup = new Group({
            position: "admin",
            creatorId: _id,
            memberId: _id,
        })

        if (newGroup) {
            newGroup.save()

            res.status(200).json({ newGroup })
        }
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const addMember = async (req: Request, res: Response) => {
    try {
        const { groupId } = req.params
        const creatotId = req.user.id
        const { memberId } = req.body

        const grupo = await Group.findById(groupId)

        if (!grupo) {
            res.status(400).json({ message: "grupo não existe" })
        }

        if (grupo?.creatorId?.toString() !== creatotId) {
            res.status(400).json({ message: "não autorizado" })
        }

        await Group.findByIdAndUpdate(groupId, {
            $addToSet: { memberId: memberId } //só add uma vez o membro
        })

        res.status(200).json({ message: "membro add" })
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const createTaskToGroup = async (req: Request, res: Response) => {
    try {
        const creatorId = req.user.id
        const { groupId, title, description } = req.body

        if (!creatorId) {
            res.status(400).json({ message: "acesso negado" })
        }

        const newTask = await Task.create({
            author: creatorId,
            title,
            description
        })

        const newTaskGroup = await Group.findByIdAndUpdate(groupId, {
            $addToSet: {taskId: newTask._id}
        }, {new: true})

        res.status(200).json(newTaskGroup)
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const deleteMember = async(req: Request, res: Response) =>{
    try {
        const creatorId = req.user._id
        const {memberId, groupId} = req.body

        const grupo = await Group.findById(groupId)

        if(!grupo){
            res.status(400).json({message: "grupo não existe"})
        }
        
        if(grupo?.creatorId?.toString() !== creatorId.toString()){
            res.status(401).json("ação não permitida")
        }

        const updateMemberGroup = Group.findByIdAndUpdate(groupId,{
            $pull: {membrerId: memberId}
        }, {new: true})
        
        res.status(200).json(updateMemberGroup)
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const deleteGroup = async(req: Request, res: Response) => {
    try {
        const user = req.user.id
        const {groupId} = req.body

        const grupo = await Group.findById(groupId)

        if(!grupo){
            res.status(400).json({message: "grupo não existe"})
        }

        if(grupo?.creatorId?.toString() === user.toString()){
            Group.findByIdAndDelete(groupId)

            res.status(200).json({message: "grupo deletado"})
        }
        
    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const getGroup = async (req: Request, res: Response) => {
    try {
        const user = req.user._id
        
        const grupos = await Group.find({
            $or:[
                {creatorId: user}, {memberId: user}
            ]
        })

        if(grupos.length === 0){
            res.status(400).json({message: "grupos não encontrado"})
        }

        res.status(200).json(grupos)

    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}