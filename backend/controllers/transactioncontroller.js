const Student = require("../models/Student");
const Book = require("../models/Book");
const Transaction = require("../models/Transaction");
const { calcFine } = require("../utils/fineCalculator");

const DUE_DAYS = 15;
const FINE_PER_DAY = 5;

exports.issueBook = async (req, res) => {
  try {
    const { studentId, bookId } = req.body;
    if (!studentId || !bookId)
      return res.status(400).json({ message: "studentId and bookId required" });

    const student = await Student.findOne({ studentId });
    if (!student) return res.status(404).json({ message: "Student not found" });

    const activeCount = await Transaction.countDocuments({
      student: student._id,
      status: "Issued",
    });
    if (activeCount >= student.maxBooks)
      return res.status(400).json({ message: "Max book limit reached" });

    const book = await Book.findOne({ bookId });
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.status !== "Available")
      return res.status(400).json({ message: "Book already issued" });

    const issueDate = new Date();
    const dueDate = new Date(issueDate);
    dueDate.setDate(issueDate.getDate() + DUE_DAYS);

    const tx = await Transaction.create({
      student: student._id,
      book: book._id,
      issueDate,
      dueDate,
      status: "Issued",
    });

    book.status = "Issued";
    await book.save();

    return res.json({ message: "Book issued", transaction: tx });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    if (!bookId) return res.status(400).json({ message: "bookId required" });

    const book = await Book.findOne({ bookId });
    if (!book) return res.status(404).json({ message: "Book not found" });

    const tx = await Transaction.findOne({
      book: book._id,
      status: "Issued",
    }).populate("student");
    if (!tx)
      return res
        .status(400)
        .json({ message: "No active transaction found for this book" });

    const returnDate = new Date();
    const fine = calcFine(tx.dueDate, returnDate, FINE_PER_DAY);

    tx.returnDate = returnDate;
    tx.fine = fine;
    tx.status = "Returned";
    await tx.save();

    book.status = "Available";
    await book.save();

    return res.json({ message: "Book returned", transaction: tx });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getStudentTransactions = async (req, res) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findOne({ studentId });
    if (!student) return res.status(404).json({ message: "Student not found" });

    const txs = await Transaction.find({ student: student._id }).populate(
      "book"
    );
    res.json(txs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
