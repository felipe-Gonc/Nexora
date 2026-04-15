import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true
    },
    title: String,
    description: { type: String, required: true },
    progress:{
        type: String,
        default: "in progress"
    }
}, { timestamps: true })

const Task = mongoose.model("Task", taskSchema);
export default Task;