const Student = require("../models/Student");
const { generateQRCode } = require("../utils/qrGenerator");

exports.registerStudent = async (req, res) => {
  try {
    const { studentId, name, email } = req.body;
    if (!studentId || !name)
      return res.status(400).json({ message: "studentId and name required" });

    const exists = await Student.findOne({ studentId });
    if (exists)
      return res.status(400).json({ message: "Student already exists" });

    const qrCode = await generateQRCode(studentId); // encode studentId in QR
    const student = await Student.create({ studentId, name, email, qrCode });
    return res.json({ message: "Student registered", student });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findOne({ studentId });
    if (!student) return res.status(404).json({ message: "Student not found" });
    return res.json(student);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ name: 1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
