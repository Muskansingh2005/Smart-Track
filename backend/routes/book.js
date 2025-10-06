const express = require("express");
const router = express.Router();
const {
  addBook,
  getAllBooks,
  findBookByBarcode,
} = require("../controllers/bookcontroller");
const { protect } = require("../middleware/authMiddleware");

// All routes here are protected and accessible only by authenticated librarians
router.post("/add", protect, addBook);
router.get("/", protect, getAllBooks);
router.get("/scan/:barcode", protect, findBookByBarcode);

module.exports = router;
