import express from "express";
import teacherController from "../controllers/teacher.controllers.js";

const TeacherRouter = express.Router();

TeacherRouter.get("/", teacherController.list);
TeacherRouter.post("/", teacherController.create);

export default TeacherRouter;
