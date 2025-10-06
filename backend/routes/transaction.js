const express = require("express");
const router = express.Router();
const {
  issueBook,
  returnBook,
  getLogs,
} = require("../controllers/transactioncontroller");
const { protect } = require("../middleware/authMiddleware");

router.post("/issue", protect, issueBook);
router.post("/return", protect, returnBook);
router.get("/logs", protect, getLogs);

module.exports = router;
