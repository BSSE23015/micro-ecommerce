import "dotenv/config"; // ← Must be first, before everything else
import express from "express";
import cors from "cors";
// import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { connectKafka } from "./config/kafka.js";
import checkoutRoutes from "./routes/checkout.js";
import webhookRoutes from "./routes/webhook.js";

const app = express();
const port = 3001;

// CORS
app.use(cors({ origin: "http://localhost:3000" }));

// Webhook route (must be before express.json because Stripe requires raw body)
app.use("/webhook", webhookRoutes);

// Parse JSON for other routes
app.use(express.json());

// Connect Database
connectDB();

// Connect Kafka
connectKafka().catch((error) =>
  console.error("Kafka Connection Error:", error),
);

// Routes
app.use("/checkout", checkoutRoutes);

// Health check route
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "payment-service",
  });
});

app.listen(port, () => {
  console.log(`Payment service is running on "http://localhost:${port}"`);
});
