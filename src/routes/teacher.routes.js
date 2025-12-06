import express from "express";
import teacherController from "../controllers/teacher.controllers.js";

const TeacherRouter = express.Router();

// GET /teachers - List teachers with pagination
TeacherRouter.get("/", teacherController.list);

// POST /teachers - Create new teacher
TeacherRouter.post("/", teacherController.create);

export default TeacherRouter;
