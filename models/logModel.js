const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  timestamp: { type: String, required: true },
  question: { type: String, required: true },
  answer: { type: String, default: "" },
  response_time_sec: { type: Number, required: true },
  success: { type: Boolean, required: true },
  error: { type: String, default: null }
});

module.exports = mongoose.model("Log", logSchema);