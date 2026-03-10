import mongoose from "mongoose";

const emailLogSchema = new mongoose.Schema({
  recipient: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["sent", "failed"],
    default: "sent",
  },
  eventType: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const EmailLog = mongoose.model("EmailLog", emailLogSchema);

export default EmailLog;
