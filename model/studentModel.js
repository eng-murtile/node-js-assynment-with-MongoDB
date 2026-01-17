import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
  },
  course: {
    type: String,
    required: [true, "Course is required"],
    trim: true,
  },
  enrollmentDate: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});



const Student = mongoose.model("Student", studentSchema);

export default Student;
