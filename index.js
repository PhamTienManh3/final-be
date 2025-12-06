import express from "express";
import cors from "cors";
import connectMongo from "./src/config/connectMongo.js";
import dotenv from "dotenv";
import TeacherRouter from "./src/routes/teacher.routes.js";
import TeacherPositionRouter from "./src/routes/teacherPosition.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectMongo();

// CORS middleware for frontend
app.use(cors({
  origin: "http://localhost:3001",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Middleware
app.use(express.json());

// Routes
app.use("/teachers", TeacherRouter);
app.use("/teacher-positions", TeacherPositionRouter);

// Root endpoint
app.get("/", (req, res) => {
  res.json({ message: "API Server is running!", version: "1.0.0" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!", error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
