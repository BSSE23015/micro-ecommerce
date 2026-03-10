import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to analytic service MongoDB");
  } catch (error) {
    console.error("Error connecting to analytic service MongoDB", error);
    process.exit(1);
  }
};

export default connectDB;
