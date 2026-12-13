const mongoose = require("mongoose");

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Plan name is required"], unique: true, trim: true },
    price: { type: Number, required: [true, "Price is required"], min: 0 },
    durationDays: { type: Number, required: [true, "Duration is required"], min: 1 },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plan", planSchema);
