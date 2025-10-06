const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const csv = require("csv-parser");
const fs = require("fs");

// Register a single student
exports.registerStudent = async (req, res) => {
  const { student_id, name, email, department, year, password } = req.body;
  try {
    let student = await Student.findOne({ $or: [{ email }, { student_id }] });
    if (student) {
      return res.status(400).json({ message: "Student already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    student = new Student({
      student_id,
      name,
      email,
      department,
      year,
      password: hashedPassword,
    });
    await student.save();

    res
      .status(201)
      .json({ message: "Student registered successfully", student });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Bulk register students via CSV
exports.bulkRegisterStudents = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Please upload a CSV file." });
  }

  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      try {
        // Assuming CSV headers match model fields
        // Add password hashing for each student
        const salt = await bcrypt.genSalt(10);
        for (let studentData of results) {
          if (studentData.password) {
            studentData.password = await bcrypt.hash(
              studentData.password,
              salt
            );
          } else {
            // Generate a default password if not provided
            studentData.password = await bcrypt.hash("student123", salt);
          }
        }
        await Student.insertMany(results, { ordered: false });
        fs.unlinkSync(req.file.path); // remove file after processing
        res
          .status(201)
          .json({ message: "Students registered successfully from CSV." });
      } catch (error) {
        fs.unlinkSync(req.file.path);
        res
          .status(500)
          .json({
            message: "Error processing CSV file.",
            error: error.message,
          });
      }
    });
};

// Get student profile by student_id
exports.getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findOne({
      student_id: req.params.student_id,
    }).populate("issuedBooks");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
