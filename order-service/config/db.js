import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to order service MongoDB");
  } catch (error) {
    console.error("Error connecting to order service MongoDB", error);
    process.exit(1);
  }
};

export default connectDB;
