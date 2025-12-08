import mongoose from "mongoose";
import collection from "../database/collection.database.js";

const teacherSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: collection.User,
      required: true,
    },

    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },

    code: { 
      type: String, 
      unique: true,
      default: function() {
        return Math.floor(1000000000 + Math.random() * 9000000000).toString();
      }
    },

    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },

    teacherPositionsId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: collection.TeacherPosition,
        required: true
      },
    ],

    degrees: [
      {
        type: { type: String },
        school: { type: String },
        major: { type: String },
        year: { type: Number },
        isGraduated: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

const TeacherModel = mongoose.model(collection.Teacher, teacherSchema);
export default TeacherModel;
