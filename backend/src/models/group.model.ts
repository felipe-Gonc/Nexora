import mongoose from "mongoose";

const groupSchema = new mongoose.Schema({
    position: { type: String, default: "user" },
    creatorId: { type: mongoose.Schema.ObjectId, ref: "User" },
    memberId: [{ type: mongoose.Schema.ObjectId, ref: "User" }],
    taskId: [{ type: mongoose.Schema.ObjectId, ref: "Task" }],
    message: [{ type: mongoose.Schema.ObjectId, ref: "Message" }]
}, { timestamps: true })

const Group = mongoose.model("Group", groupSchema);
export default Group;