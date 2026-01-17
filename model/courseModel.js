import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },
    code: {
        type: String,
        required: [true, "Course code is required"],
        unique: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    credits: {
        type: Number,
        required: [true, "Credits are required"],
        min: 1,
    },
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher",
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

const Course = mongoose.model("Course", courseSchema);

export default Course;
