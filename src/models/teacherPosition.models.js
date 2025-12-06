import mongoose from "mongoose";
import collection from "../database/collection.database.js";

const teacherPositionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    des: { type: String },

    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const TeacherPositionModel = mongoose.model(
  collection.TeacherPosition,
  teacherPositionSchema
);
export default TeacherPositionModel;
