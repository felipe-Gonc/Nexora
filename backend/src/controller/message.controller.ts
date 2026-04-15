import type { Request, Response } from "express";
import { Types } from "mongoose"

import Conversation from "../models/conversation.model.ts";
import Message from "../models/message.model.ts";

declare global {
    namespace Express {
        interface Request {
            user?: any
        }
    }
}

export const getMessage = async (req: Request, res: Response) => {
    try {
        const { id: receiverId } = req.params
        const senderId = req.user.id

        if (!senderId) {
            res.status(400).json({ message: "Usuario nao encontrado" })
        }

        const conversation = await Conversation.findOne({
            participants: { $all: [receiverId, senderId] }
        }).populate("message")

        if (!conversation) {
            return res.status(200).json([])
        }

        const message = conversation.message

        res.status(200).json(message)

    } catch (error) {
        res.status(500).json((error as Error).message)
    }
}

export const sendMessage = async (req: Request, res: Response) => {
    try {
        const { message } = req.body;
        const receiverId = req.params.id as string;
        const senderId = req.user.id;

        const senderObjectId = new Types.ObjectId(senderId);
        const receiverObjectId = new Types.ObjectId(receiverId);

        let conversation = await Conversation.findOne({
            participants: { $all: [senderObjectId, receiverObjectId] }
        });

        if (!conversation) {
            conversation = await Conversation.create({
                participants: [senderObjectId, receiverObjectId]
            });
        }

        const newMessage = await Message.create({
            senderId: senderObjectId,
            receiverId: receiverObjectId,
            message
        });

        await Promise.all([conversation.save(), newMessage.save()]);

        res.status(200).json(newMessage)

    } catch (error) {
        res.status(500).json((error as Error).message)
    }
};