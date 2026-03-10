import "dotenv/config"; // ← first
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import { connectKafka } from "./config/kafka.js";

connectDB();
connectKafka().catch((error) =>
  console.error("Kafka Connection Error:", error),
);

const app = express();
const port = 3004;
app.use(cors({ origin: "http://localhost:3000" }));

app.listen(port, () => {
  console.log(`Email service is running on "http://localhost:${port}"`);
});
