const mongoose = require("mongoose");

const weatherSchema = new mongoose.Schema({
  city: { type: String, required: true, unique: true },
  temperature: Number,
  humidity: Number,
  condition: String
});

module.exports = mongoose.model("Weather", weatherSchema);
