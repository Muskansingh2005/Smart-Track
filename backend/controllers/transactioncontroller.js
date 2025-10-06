const Transaction = require("../models/Transaction");
const Student = require("../models/Student");
const Book = require("../models/Book");

const MAX_BOOKS_ALLOWED = 3;
const FINE_PER_DAY = 5;

// Issue a book
exports.issueBook = async (req, res) => {
  const { student_id, book_barcode } = req.body;
  try {
    const student = await Student.findOne({ student_id });
    if (!student) return res.status(404).json({ message: "Student not found" });

    const book = await Book.findOne({ barcode: book_barcode });
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (student.issuedBooks.length >= MAX_BOOKS_ALLOWED) {
      return res
        .status(400)
        .json({
          message: `Student already has ${MAX_BOOKS_ALLOWED} books issued.`,
        });
    }
    if (book.status === "Issued") {
      return res.status(400).json({ message: "Book is already issued." });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 15); // 15 days due date

    const transaction = new Transaction({
      student: student._id,
      book: book._id,
      due_date: dueDate,
    });
    await transaction.save();

    book.status = "Issued";
    await book.save();

    student.issuedBooks.push(book._id);
    await student.save();

    res.status(201).json({ message: "Book issued successfully", transaction });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Return a book
exports.returnBook = async (req, res) => {
  const { book_barcode } = req.body;
  try {
    const book = await Book.findOne({ barcode: book_barcode });
    if (!book) return res.status(404).json({ message: "Book not found" });

    const transaction = await Transaction.findOne({
      book: book._id,
      status: "Issued",
    });
    if (!transaction)
      return res
        .status(404)
        .json({ message: "No active issue transaction found for this book." });

    const returnDate = new Date();
    let fine = 0;
    if (returnDate > transaction.due_date) {
      const diffTime = Math.abs(returnDate - transaction.due_date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      fine = diffDays * FINE_PER_DAY;
    }

    transaction.return_date = returnDate;
    transaction.status = "Returned";
    transaction.fine = fine;
    await transaction.save();

    book.status = "Available";
    await book.save();

    await Student.updateOne(
      { _id: transaction.student },
      { $pull: { issuedBooks: book._id } }
    );

    res
      .status(200)
      .json({
        message: "Book returned successfully",
        fine_charged: fine,
        transaction,
      });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all transaction logs
exports.getLogs = async (req, res) => {
  try {
    const logs = await Transaction.find()
      .populate("student", "name student_id")
      .populate("book", "title barcode");
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
