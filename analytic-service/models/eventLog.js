const mongoose = require("mongoose");

const eventLogSchema = new mongoose.Schema({
  event: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    required: true,
  },
  payload: object,
  occuredAt: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("EventLog", eventLogSchema);