import mongoose from "mongoose";

const careerSchema = new mongoose.Schema(
  {
    title: String,
    field: String,
    description: String,
    salaryRange: String,
    skills: String,
    education: String,
  },
  { timestamps: true }
);

export default mongoose.model("Career", careerSchema);
