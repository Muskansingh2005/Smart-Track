const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  book_id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String, unique: true },
  barcode: { type: String, required: true, unique: true },
  status: { type: String, enum: ["Available", "Issued"], default: "Available" },
});

module.exports = mongoose.model("Book", BookSchema);
