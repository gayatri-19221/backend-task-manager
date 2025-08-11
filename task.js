import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true
  },
  description: {
    type: String,
    required: [true, "Description is required"]
  },
  status: {
    type: String,
    enum: ["Pending", "Completed"],
    default: "Pending"
  }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
