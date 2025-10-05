const express = require("express");
const router = express.Router();
const {
  issueBook,
  returnBook,
  getStudentTransactions,
} = require("../controllers/transactioncontroller");

router.post("/issue", issueBook);
router.post("/return", returnBook);
router.get("/student/:studentId", getStudentTransactions);

module.exports = router;
