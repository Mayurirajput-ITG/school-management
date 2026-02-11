const express = require('express');
const router = express.Router();
const controllers=require('../controller/studentController.js');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Student = require('../models/student.js');

const Class = require('../models/class.js');
//student register
router.post('/login',controllers.studentLogin);
router.post('/',controllers.studentRegister);
//get all students
router.get('/',controllers.studentGet);
//get list of students by  name
router.get('/list',controllers.studentList);
// get student by classid
router.get('/classId/:id',controllers.getStudentByClass);
//delete student by id
router.delete('/:id',controllers.deleteStudent);
// get student by id
router.get('/:id',controllers.studentById)
// update student by id
router.put('/update/:id',controllers.updateStudent);
// update the status of student
router.put('/Active/:id',controllers.activeStudent);

// update the ststus of student
router.put('/Inactive/:id',controllers.inactiveStudent);



 module.exports=router;