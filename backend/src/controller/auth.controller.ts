import type { Request, Response} from "express"
import User from "../models/user.model.ts"
import bcrypt from "bcrypt"
import { createJWT } from "../libs/createJWT.ts"

export const signin = async (req: Request, res: Response) => {
    const { name, email, password } = req.body

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: "todos os campos devem ser preenchido." })
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "a senha tem menos de 6 caracteres." })
        }

        const isValidEmail = (e: string) => {
            const res = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return res.test(e);
        };

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "email inválido." })
        }

        const user = await User.findOne({ email })

        if (user) {
            return res.status(400).json({ message: "esse email já esta sendo usado" })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })

        if (newUser) {
            await newUser.save()
            const token = createJWT(newUser._id.toString(), res)

            return res.status(201).json({ token, newUser })
        } else {
            res.status(400).json({ message: "User invalido" })
        }

    } catch (error) {
        res.status(500).json({ message: (error as Error).message })
    }
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    try {
        const isValidEmail = (e: string) => {
            const res = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return res.test(e);
        };

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "email inválido." })
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "a senha tem menos de 6 caracteres." })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "senha ou email invalidos." })
        }

        const correctPassword = await bcrypt.compare(password, user.password)

        if (correctPassword) {
            const token = createJWT(user.id.toString(), res)

            return res.status(201).json({ token, user })
        } else {
            return res.status(400).json({ message: "senha ou email invalidos." })
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message })
    }
}

export const logout = (req: Request, res: Response) => {
    try {
        res.cookie("jwt", " "), { maxAge: 0 }
        res.status(200).json({ message: "Usuario saiu" })
    } catch (error) {
        res.status(400).json({ message: (error as Error).message })
    }
}

export const check = async (req: Request, res: Response,) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        res.status(500).json({ message:(error as Error).message });
    }
};