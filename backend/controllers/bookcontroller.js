const Book = require("../models/Book");
exports.addBook = async (req, res) => {
  try {
    const { bookId, title, author } = req.body;
    if (!bookId || !title)
      return res.status(400).json({ message: "bookId and title required" });

    const exists = await Book.findOne({ bookId });
    if (exists) return res.status(400).json({ message: "Book already exists" });

    // For barcode you can use bookId or generate another code. Here use bookId
    const book = await Book.create({ bookId, title, author, barcode: bookId });
    return res.json({ message: "Book added", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ title: 1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBook = async (req, res) => {
  try {
    const { bookId } = req.params;
    const book = await Book.findOne({ bookId });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
