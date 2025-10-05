const express = require("express");
const router = express.Router();
const {
  registerStudent,
  getStudent,
  getAllStudents,
} = require("../controllers/studentcontroller");

router.post("/register", registerStudent);
router.get("/:studentId", getStudent);
router.get("/", getAllStudents);

module.exports = router;
