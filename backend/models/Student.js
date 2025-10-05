const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true }, // e.g., roll no
  name: { type: String, required: true },
  email: String,
  qrCode: String, // store data:image/png;base64,... so frontend can display
  maxBooks: { type: Number, default: 3 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Student", StudentSchema);
