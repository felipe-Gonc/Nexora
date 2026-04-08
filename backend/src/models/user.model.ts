import mongoose from "mongoose";
import type { TypeUser } from "../type/TypeUser.ts";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: { type: String, required: true },
    password: { type: String, required: true },

    taks: [{ type: mongoose.Schema.ObjectId, ref: "Task" }],
    friends: [{ type: mongoose.Schema.ObjectId, ref: "User" }],
    group: [{ type: mongoose.Schema.ObjectId, ref: "Group" }]
}, { timestamps: true })

const User = mongoose.model<TypeUser>("User", userSchema);
export default User;