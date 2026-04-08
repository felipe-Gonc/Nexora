import mongoose from "mongoose"

export interface TypeUser{
  email: string
  name: string
  password: string
  tasks: mongoose.Types.ObjectId[]
  friends: mongoose.Types.ObjectId[]
  group: mongoose.Types.ObjectId[]
}