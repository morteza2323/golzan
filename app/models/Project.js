// app/models/Project.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    numericId: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    videoUrl: { type: String },
    categories:{ type: [String], default: [] },
    capacity: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", projectSchema);
