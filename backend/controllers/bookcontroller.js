const Book = require("../models/Book");

// Add a new book
exports.addBook = async (req, res) => {
  const { book_id, title, author, isbn, barcode } = req.body;
  try {
    const bookExists = await Book.findOne({
      $or: [{ book_id }, { barcode }, { isbn }],
    });
    if (bookExists) {
      return res
        .status(400)
        .json({
          message: "Book with this ID, Barcode, or ISBN already exists",
        });
    }
    const book = new Book({ book_id, title, author, isbn, barcode });
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all books
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find({});
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Find a book by barcode
exports.findBookByBarcode = async (req, res) => {
  try {
    const book = await Book.findOne({ barcode: req.params.barcode });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
