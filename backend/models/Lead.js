const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  company: { type: String, required: true },
  status: { type: String, required: true, default: "New" },
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);
