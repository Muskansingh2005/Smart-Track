const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  bookId: { type: String, required: true, unique: true }, // your library code e.g. B001
  title: { type: String, required: true },
  author: String,
  barcode: { type: String, required: true, unique: true },
  status: { type: String, enum: ["Available", "Issued"], default: "Available" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Book", BookSchema);
