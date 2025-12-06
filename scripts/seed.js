import mongoose from "mongoose";
import dotenv from "dotenv";
import UserModel from "../src/models/user.models.js";
import TeacherModel from "../src/models/teacher.models.js";
import TeacherPositionModel from "../src/models/teacherPosition.models.js";

dotenv.config();

// Vietnamese names for random generation
const firstNames = [
  "Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng",
  "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý", "Đào", "Mai", "Đinh", "Lâm"
];

const middleNames = [
  "Văn", "Thị", "Hoàng", "Minh", "Quốc", "Anh", "Thanh", "Đức", "Bảo", "Kim",
  "Ngọc", "Hồng", "Thành", "Xuân", "Hữu", "Công", "Thiện", "Quang", "Trung", "Phúc"
];

const lastNames = [
  "An", "Bình", "Cường", "Dũng", "Em", "Phong", "Giang", "Hà", "Hải", "Hùng",
  "Khoa", "Linh", "Long", "Minh", "Nam", "Phương", "Quân", "Sơn", "Tâm", "Thảo",
  "Thiện", "Toàn", "Trung", "Tú", "Việt", "Tuấn", "Huy", "Đạt", "Phát", "Lộc"
];

// Teacher positions data
const teacherPositionsData = [
  { name: "Giảng viên", code: "GV", des: "Giảng viên giảng dạy tại trường" },
  { name: "Giáo sư", code: "GS", des: "Giáo sư - Học hàm cao nhất trong giáo dục đại học" },
  { name: "Phó Giáo sư", code: "PGS", des: "Phó Giáo sư - Học hàm cao cấp trong giáo dục đại học" },
  { name: "Tiến sĩ", code: "TS", des: "Tiến sĩ - Học vị nghiên cứu sinh hoàn thành" },
  { name: "Thạc sĩ", code: "ThS", des: "Thạc sĩ - Học vị sau đại học" },
  { name: "Trưởng khoa", code: "TK", des: "Trưởng khoa - Quản lý và điều hành khoa" },
  { name: "Phó Trưởng khoa", code: "PTK", des: "Phó Trưởng khoa - Hỗ trợ trưởng khoa trong quản lý" },
  { name: "Trưởng bộ môn", code: "TBM", des: "Trưởng bộ môn - Phụ trách bộ môn chuyên ngành" },
  { name: "Phó Trưởng bộ môn", code: "PTBM", des: "Phó Trưởng bộ môn - Hỗ trợ trưởng bộ môn" },
  { name: "Giảng viên chính", code: "GVC", des: "Giảng viên chính - Giảng viên có thâm niên và kinh nghiệm" },
  { name: "Giảng viên cao cấp", code: "GVCC", des: "Giảng viên cao cấp - Giảng viên cấp cao trong hệ thống" },
  { name: "Trợ giảng", code: "TG", des: "Trợ giảng - Hỗ trợ giảng viên trong giảng dạy" },
  { name: "Nghiên cứu sinh", code: "NCS", des: "Nghiên cứu sinh - Đang thực hiện nghiên cứu tiến sĩ" },
  { name: "Cố vấn học tập", code: "CVHT", des: "Cố vấn học tập - Hướng dẫn và tư vấn sinh viên" },
  { name: "Hiệu trưởng", code: "HT", des: "Hiệu trưởng - Lãnh đạo cao nhất của trường" }
];

// Helper functions
function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomElements(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateRandomEmail(name, index) {
  const nameParts = name.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .split(" ");
  const emailName = nameParts.join("") + index;
  const domains = ["gmail.com", "outlook.com", "edu.vn", "university.edu.vn"];
  return `${emailName}@${getRandomElement(domains)}`;
}

function generateRandomPhone() {
  const prefixes = ["090", "091", "092", "093", "094", "096", "097", "098", "099", "086", "088"];
  const prefix = getRandomElement(prefixes);
  const number = Math.floor(Math.random() * 10000000).toString().padStart(7, "0");
  return prefix + number;
}

function generateRandomAddress() {
  const streets = [
    "Nguyễn Huệ", "Lê Lợi", "Trần Hưng Đạo", "Hai Bà Trưng", "Điện Biên Phủ",
    "Nguyễn Trãi", "Võ Văn Tần", "Nam Kỳ Khởi Nghĩa", "Cách Mạng Tháng 8", "Lý Thường Kiệt"
  ];
  const districts = [
    "Quận 1", "Quận 3", "Quận 5", "Quận 7", "Quận 10",
    "Bình Thạnh", "Phú Nhuận", "Tân Bình", "Gò Vấp", "Thủ Đức"
  ];
  const cities = ["TP. Hồ Chí Minh", "Hà Nội", "Đà Nẵng", "Cần Thơ", "Hải Phòng"];
  const streetNumber = Math.floor(Math.random() * 500) + 1;
  return `${streetNumber} ${getRandomElement(streets)}, ${getRandomElement(districts)}, ${getRandomElement(cities)}`;
}

function generateRandomIdentity() {
  const digits = Math.floor(Math.random() * 1000000000000).toString().padStart(12, "0");
  return digits;
}

function generateRandomDOB() {
  // Age between 25 and 65
  const year = 1960 + Math.floor(Math.random() * 35);
  const month = Math.floor(Math.random() * 12);
  const day = Math.floor(Math.random() * 28) + 1;
  return new Date(year, month, day);
}

function generateRandomStartDate() {
  // Start date between 2010 and 2023
  const year = 2010 + Math.floor(Math.random() * 14);
  const month = Math.floor(Math.random() * 12);
  const day = Math.floor(Math.random() * 28) + 1;
  return new Date(year, month, day);
}

function generateRandomDegrees() {
  const degreeTypes = ["Cử nhân", "Thạc sĩ", "Tiến sĩ", "Kỹ sư"];
  const schools = [
    "Đại học Bách Khoa TP.HCM", "Đại học Quốc gia Hà Nội", "Đại học Sư phạm TP.HCM",
    "Đại học Kinh tế TP.HCM", "Đại học Khoa học Tự nhiên", "Đại học Công nghệ Thông tin",
    "MIT", "Stanford University", "Harvard University", "Tokyo University"
  ];
  const majors = [
    "Công nghệ thông tin", "Kinh tế", "Toán học", "Vật lý", "Hóa học",
    "Sinh học", "Ngôn ngữ Anh", "Quản trị kinh doanh", "Kỹ thuật điện", "Cơ khí"
  ];

  const numDegrees = Math.floor(Math.random() * 3) + 1;
  const degrees = [];
  
  for (let i = 0; i < numDegrees; i++) {
    degrees.push({
      type: getRandomElement(degreeTypes),
      school: getRandomElement(schools),
      major: getRandomElement(majors),
      year: 1990 + Math.floor(Math.random() * 30),
      isGraduated: Math.random() > 0.1
    });
  }
  
  return degrees;
}

async function seedDatabase() {
  try {
    // Connect to MongoDB
    const mongoUrl = process.env.MONGODB_URL || "mongodb://localhost:27017/teacher_management";
    console.log("🔄 Đang kết nối tới MongoDB...");
    await mongoose.connect(mongoUrl);
    console.log("✅ Đã kết nối MongoDB thành công!");

    // Clear existing data
    console.log("\n🔄 Xóa dữ liệu cũ...");
    await TeacherModel.deleteMany({});
    await TeacherPositionModel.deleteMany({});
    await UserModel.deleteMany({ role: "TEACHER" });
    console.log("✅ Đã xóa dữ liệu cũ!");

    // Insert 15 teacher positions
    console.log("\n🔄 Đang thêm 15 chức vụ giáo viên...");
    const insertedPositions = await TeacherPositionModel.insertMany(teacherPositionsData);
    console.log(`✅ Đã thêm ${insertedPositions.length} chức vụ giáo viên!`);
    
    // Display inserted positions
    console.log("\n📋 Danh sách chức vụ:");
    insertedPositions.forEach((pos, index) => {
      console.log(`   ${index + 1}. ${pos.name} (${pos.code})`);
    });

    // Insert 50 teachers
    console.log("\n🔄 Đang thêm 50 giáo viên...");
    const teachers = [];

    for (let i = 1; i <= 50; i++) {
      // Generate random Vietnamese name
      const name = `${getRandomElement(firstNames)} ${getRandomElement(middleNames)} ${getRandomElement(lastNames)}`;
      
      // Create user first
      const userData = {
        name,
        email: generateRandomEmail(name, i),
        phoneNumber: generateRandomPhone(),
        address: generateRandomAddress(),
        identity: generateRandomIdentity(),
        dob: generateRandomDOB(),
        role: "TEACHER",
        isDeleted: false
      };

      const user = await UserModel.create(userData);

      // Randomly assign 1-3 positions to each teacher
      const numPositions = Math.floor(Math.random() * 3) + 1;
      const randomPositions = getRandomElements(insertedPositions, numPositions);
      const positionIds = randomPositions.map(pos => pos._id);

      // Create teacher
      const teacherData = {
        userId: user._id,
        isActive: Math.random() > 0.1, // 90% active
        isDeleted: false,
        startDate: generateRandomStartDate(),
        teacherPositionsId: positionIds,
        degrees: generateRandomDegrees()
      };

      const teacher = await TeacherModel.create(teacherData);
      teachers.push({ user, teacher, positions: randomPositions });

      // Progress indicator
      if (i % 10 === 0) {
        console.log(`   Đã thêm ${i}/50 giáo viên...`);
      }
    }

    console.log(`✅ Đã thêm ${teachers.length} giáo viên!`);

    // Display summary
    console.log("\n📊 Tổng kết:");
    console.log(`   - Chức vụ giáo viên: ${insertedPositions.length}`);
    console.log(`   - Giáo viên: ${teachers.length}`);
    
    console.log("\n📋 Một số giáo viên mẫu:");
    for (let i = 0; i < 5; i++) {
      const { user, teacher, positions } = teachers[i];
      console.log(`\n   ${i + 1}. ${user.name}`);
      console.log(`      - Email: ${user.email}`);
      console.log(`      - SĐT: ${user.phoneNumber}`);
      console.log(`      - Chức vụ: ${positions.map(p => p.name).join(", ")}`);
    }

    console.log("\n✅ Seed dữ liệu hoàn tất!");
    
  } catch (error) {
    console.error("❌ Lỗi khi seed dữ liệu:", error);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌 Đã ngắt kết nối MongoDB.");
    process.exit(0);
  }
}

// Run the seed function
seedDatabase();
