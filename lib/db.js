import mongoose from "mongoose";

let cached = global.mongooseConn;

export async function connectDB() {
  if (!cached) {
    cached = global.mongooseConn = mongoose.connect(process.env.MONGODB_URI);
  }
  return cached;
}
