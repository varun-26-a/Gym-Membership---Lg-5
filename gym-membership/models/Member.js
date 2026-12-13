const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Member name is required"], trim: true },
    phone: { type: String, required: [true, "Phone is required"], trim: true },
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    currentPlan: { type: mongoose.Schema.Types.ObjectId, ref: "Plan", default: null },
    planStart: { type: Date, default: null },
    planEnd: { type: Date, default: null },
    checkIns: [{ type: Date }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
