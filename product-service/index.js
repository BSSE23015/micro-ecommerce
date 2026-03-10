import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoutes from "./routes/product.js"; // ✅ product.js not products.js

const app = express();
const port = 3002;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.use("/products", productRoutes);

connectDB();

app.listen(port, () => {
  console.log(`Product Service listening at http://localhost:${port}`);
});
