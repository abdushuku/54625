const express = require('express');
const router = express.Router();
const studentController = require('../Controller/student.controller');
const { compareStudents } = require('../Model/comapreStudents');
router.get('/all', studentController.getAllStudents);
router.post('/find', studentController.find_one);
router.post('/compare', compareStudents);
router.put('/update/:id', studentController.updateStudentFromDatabase);
router.post('/generate-excel', studentController.generateExcelReport);

module.exports = router;