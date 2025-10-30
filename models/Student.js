const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  course: {
    type: String,
    required: [true, "Course is required"]
  },
  age: {
    type: Number,
    min: [1, "Age must be at least 1"]
  },
  city: String
});

module.exports = mongoose.model("Student", studentSchema);
