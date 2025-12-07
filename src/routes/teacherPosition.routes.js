import express from "express";
import teacherPositionController from "../controllers/teacherPosition.controllers.js";

const TeacherPositionRouter = express.Router();

TeacherPositionRouter.get("/", teacherPositionController.list);
TeacherPositionRouter.post("/", teacherPositionController.create);

export default TeacherPositionRouter;
