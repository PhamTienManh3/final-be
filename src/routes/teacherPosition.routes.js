import express from "express";
import teacherPositionController from "../controllers/teacherPosition.controllers.js";

const TeacherPositionRouter = express.Router();

// GET /teacher-positions - List all positions
TeacherPositionRouter.get("/", teacherPositionController.list);

// POST /teacher-positions - Create new position
TeacherPositionRouter.post("/", teacherPositionController.create);

export default TeacherPositionRouter;
