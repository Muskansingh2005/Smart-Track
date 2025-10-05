const express = require("express");
const router = express.Router();
const {
  addBook,
  getAllBooks,
  getBook,
} = require("../controllers/bookcontroller");

router.post("/add", addBook);
router.get("/:bookId", getBook);
router.get("/", getAllBooks);

module.exports = router;
