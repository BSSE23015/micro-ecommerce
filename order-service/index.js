import "dotenv/config";
import express from "express";
import cors from "cors";
import orderRoutes from "./routes/order.js";
import connectDB from "./config/db.js";
import { connectKafka } from "./config/kafka.js";

connectDB();

connectKafka().catch((error) =>
  console.error("Kafka Connection Error:", error),
);

const app = express();
const port = 3003;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "order-service" });
});

app.listen(port, () => {
  console.log(`Order service is running on http://localhost:${port}`);
});
