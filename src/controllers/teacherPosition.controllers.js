import TeacherPositionModel from "../models/teacherPosition.models.js";

const teacherPositionController = {

  list: async (req, res) => {
    try {
      const positions = await TeacherPositionModel.find({ isDeleted: false })
        .sort({ createdAt: -1 });

      return res.status(200).json({
        data: positions,
      });
    } catch (error) {
      console.error("Error listing teacher positions:", error);
      return res.status(500).json({
        message: "Lỗi khi lấy danh sách vị trí công tác",
        error: error.message,
      });
    }
  },

  create: async (req, res) => {
    try {
      const { code, name, des } = req.body;

      if (!code || !name) {
        return res.status(400).json({
          message: "Mã và tên vị trí công tác là bắt buộc",
        });
      }

      const existingPosition = await TeacherPositionModel.findOne({ code });
      if (existingPosition) {
        return res.status(400).json({
          message: "Mã vị trí công tác đã tồn tại",
        });
      }

      const newPosition = new TeacherPositionModel({
        code,
        name,
        des: des || "",
        isActive: true,
        isDeleted: false,
      });

      await newPosition.save();

      return res.status(201).json({
        message: "Tạo vị trí công tác thành công",
        data: newPosition,
      });
    } catch (error) {
      console.error("Error creating teacher position:", error);
      return res.status(500).json({
        message: "Lỗi khi tạo vị trí công tác",
        error: error.message,
      });
    }
  },
};

export default teacherPositionController;