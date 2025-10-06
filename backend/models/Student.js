const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  student_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: { type: String },
  year: { type: Number },
  password: { type: String, required: true }, // For student login
  issuedBooks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book" }],
});

module.exports = mongoose.model("Student", StudentSchema);
