const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Student = require("./models/Student");

dotenv.config();
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ DB connection error:", err));

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.post("/students", async (req, res) => {
  const { name, course, age, city } = req.body;
  if (!name || !course)
    return res.status(400).json({ message: "Name and course are required" });

  const student = new Student({ name, course, age, city });
  await student.save();
  res.status(201).json(student);
});

app.put("/students/:id", async (req, res) => {
  const { id } = req.params;
  const updated = await Student.findByIdAndUpdate(id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Student not found" });
  res.json(updated);
});

app.delete("/students/:id", async (req, res) => {
  const { id } = req.params;
  const deleted = await Student.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted successfully" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
