const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Model
const Student = mongoose.model('Student', studentSchema);

// Default Route
router.get('/', (req, res) => {
    res.send("Welcome to the Student Management System API");
});

// CREATE – Add a student
router.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).send(student);
    } catch (err) {
        res.status(400).send(err);
    }
});

// READ – Get all students
router.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (err) {
        res.status(500).send(err);
    }
});

// UPDATE – Update student by ID
router.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) return res.status(404).send("Student not found");
        res.send(student);
    } catch (err) {
        res.status(400).send(err);
    }
});

// DELETE – Delete student by ID
router.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).send("Student not found");
        res.send({ message: "Student deleted successfully" });
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;
