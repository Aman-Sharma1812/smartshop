require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
(async () => {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/smartshop");
  const email = (process.env.ADMIN_EMAIL || "admin@smartshop.local").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(password, 12);
  await User.findOneAndUpdate({ email }, { name: process.env.ADMIN_NAME || "SmartShop Admin", email, passwordHash, role: "admin" }, { upsert: true, new: true, setDefaultsOnInsert: true });
  console.log(`Admin ready: ${email}. Change the password before production.`);
  await mongoose.disconnect();
})().catch(err => { console.error(err); process.exit(1); });
