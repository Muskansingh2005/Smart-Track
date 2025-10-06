const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  registerStudent,
  bulkRegisterStudents,
  getStudentProfile,
} = require("../controllers/studentcontroller");
const { protect } = require("../middleware/authMiddleware");

const upload = multer({ dest: "uploads/" });

router.post("/register", protect, registerStudent);
router.post(
  "/bulk-register",
  protect,
  upload.single("file"),
  bulkRegisterStudents
);
router.get("/:student_id", protect, getStudentProfile);

module.exports = router;
