import mongoose from "mongoose";
import collection from "../database/collection.database.js";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String },
    address: { type: String },
    identity: { type: String },
    dob: { type: Date },

    isDeleted: { type: Boolean, default: false },

    role: {
      type: String,
      enum: ["STUDENT", "TEACHER", "ADMIN", "SECURITY"],
      default: "STUDENT",
    },
  },
  { timestamps: true }
);

const UserModel = mongoose.model(collection.User, userSchema);
export default UserModel;
