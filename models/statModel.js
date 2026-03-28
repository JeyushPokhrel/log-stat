
const mongoose = require("mongoose");

const statSchema = new mongoose.Schema({
  total_queries: { type: Number, required: true },
  successful: { type: Number, required: true },
  failed: { type: Number, required: true },
  average_response_time_sec: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Stat", statSchema);