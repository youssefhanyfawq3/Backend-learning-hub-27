import { log,error } from "node:console";
import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try{
    await mongoose.connect(process.env.MONGO_URI as string);
    log("✅ MongoDB connected successfully");
  }catch(err){
    error("❌ MongoDB connection failed:", err);
    process.exit(1);
  }
};
