import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
  title: String,
  description: String,
  completed: { type: Boolean, default: false },
},
{ collection: "todos" });
export default todoSchema;
