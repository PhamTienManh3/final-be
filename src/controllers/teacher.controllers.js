import TeacherModel from "../models/teacher.models.js";
import UserModel from "../models/user.models.js";

const teacherController = {
  // GET /teachers - List teachers with pagination
  list: async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;

      // Get total count
      const total = await TeacherModel.countDocuments({ isDeleted: false });

      // Get teachers with populated references
      const teachers = await TeacherModel.find({ isDeleted: false })
        .populate("userId", "name email phoneNumber address identity dob")
        .populate("teacherPositionsId", "name code des")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      return res.status(200).json({
        data: teachers,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      console.error("Error listing teachers:", error);
      return res.status(500).json({
        message: "Lỗi khi lấy danh sách giáo viên",
        error: error.message,
      });
    }
  },

  // POST /teachers - Create new teacher
  create: async (req, res) => {
    try {
      const {
        name,
        email,
        phoneNumber,
        address,
        identity,
        dob,
        teacherPositionsId,
        degrees,
      } = req.body;

      // Validate required fields
      if (!name || !email || !identity) {
        return res.status(400).json({
          message: "Tên, email và CCCD là bắt buộc",
        });
      }

      // Check if email already exists
      const existingUser = await UserModel.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          message: "Email đã tồn tại trong hệ thống",
        });
      }

      // Create User first
      const newUser = new UserModel({
        name,
        email,
        phoneNumber: phoneNumber || "",
        address: address || "",
        identity: identity || "",
        dob: dob ? new Date(dob) : null,
        role: "TEACHER",
        isDeleted: false,
      });

      await newUser.save();

      // Create Teacher with reference to User
      const newTeacher = new TeacherModel({
        userId: newUser._id,
        teacherPositionsId: teacherPositionsId || [],
        degrees: degrees || [],
        startDate: new Date(),
        isActive: true,
        isDeleted: false,
      });

      await newTeacher.save();

      // Populate and return the created teacher
      const populatedTeacher = await TeacherModel.findById(newTeacher._id)
        .populate("userId", "name email phoneNumber address identity dob")
        .populate("teacherPositionsId", "name code des");

      return res.status(201).json({
        message: "Tạo giáo viên thành công",
        data: populatedTeacher,
      });
    } catch (error) {
      console.error("Error creating teacher:", error);
      return res.status(500).json({
        message: "Lỗi khi tạo giáo viên",
        error: error.message,
      });
    }
  },
};

export default teacherController;