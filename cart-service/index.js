import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cartRoutes from "./routes/cart.js"; // ← ADD THIS
dotenv.config();
connectDB();

const app = express();
const port = 3006;
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json()); // ← ADD THIS (required to parse req.body)
app.use("/api/cart", cartRoutes); // ← ADD THIS
app.listen(port, () => {
  console.log(`Cart service is running on "http://localhost:${port}"`);
});
