require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("../models/User");

async function seedAdmin() {
  await mongoose.connect(process.env.MONGODB_URI);
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    console.log("Admin already exists.");
  } else {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await User.create({ name: process.env.ADMIN_NAME, email, password: hashed, role: "admin" });
    console.log("Admin account created.");
  }
  await mongoose.disconnect();
}

seedAdmin();
