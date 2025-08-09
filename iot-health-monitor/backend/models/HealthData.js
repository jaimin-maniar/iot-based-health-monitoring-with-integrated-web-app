const mongoose = require("mongoose");

const healthDataSchema = new mongoose.Schema(
  {
    ecgValue: Number,
    bpm: Number,
    fallDetected: Boolean,
    ambientTemp: Number,
    objectTemp: Number,
    latitude: String,
    longitude: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("HealthData", healthDataSchema);
