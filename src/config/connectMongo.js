import mongoose from "mongoose";

const connectMongo = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Kết nối DB thành công!");
    } catch (error) {
        console.log("Lỗi kết nối DB!");
    }
};

export default connectMongo;