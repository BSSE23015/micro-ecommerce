import mongoose from "mongoose";
import path from "path";
import fs from "fs";
import Product from "../models/Product.js";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve("./.env") });

const productsFile = path.resolve("./seeds/products.json");
const products = JSON.parse(fs.readFileSync(productsFile, "utf-8"));

const seedProducts = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) throw new Error("MONGO_URI is undefined");

    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB Connected");

    await Product.deleteMany({});
    console.log("🗑️ Existing products cleared");

    await Product.insertMany(products);
    console.log("🌱 Products seeded successfully!");

    process.exit();
  } catch (err) {
    console.error("❌ Seeding Error:", err);
    process.exit(1);
  }
};

seedProducts();
