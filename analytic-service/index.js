import express from "express";
import cors from "cors";

import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";
import { connectKafka } from "./config/kafka.js";
connectDB();
connectKafka().catch((error) =>
  console.error("Kafka Connection Error:", error),
);

const app = express();
const port = 3005;

app.use(cors({ origin: "http://localhost:3000" }));

app.listen(port, () => {
  console.log(`Analytic service is running on "http://localhost:${port}"`);
});
