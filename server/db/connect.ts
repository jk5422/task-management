import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

export const connectDB = async () => {
    if (mongoose?.connection?.readyState >= 1) return;

    try {
        await mongoose.connect(MONGODB_URI);
    } catch (error) {
        console.error("MongoDB connection Failed", error);
        throw error;
    }
};