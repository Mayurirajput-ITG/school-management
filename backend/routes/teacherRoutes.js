



 const express = require('express');
 const router = express.Router();

 const jwt = require('jsonwebtoken');
 const bcrypt = require('bcryptjs');

 const Teacher = require('../models/teacher.js');
 const Class = require('../models/class.js');
 const Subject=require('../models/subject.js');
const { message, error } = require('../validators/adminValidation.js');
const Student = require('../models/student.js');
 router.get('/',async(req,res)=>{
    const teachers = await Teacher.findAll({
      include: [
         { model: Class, attributes: ['id', 'className'] }, // Specify class fields
         { model: Subject, attributes: ['id', 'SubjectName'] } // Specify subject fields
      ]
  });
    res.json(teachers);
 })

//  router.post('/',async(req,res)=>{
   

//     const { name, email,password,address,subjectId, classId} = req.body;
//     console.log(req.body);
//     const emailExists = await Teacher.findOne({ email: email });
//     console.log(emailExists);
//     if (emailExists) return res.json("Email already registered")
    
//     const newTeacher=await Teacher.create({name:name,email:email,password:password,address:address,subjectId,classId});
//     res.status(201).json(newTeacher);
//  })

router.post('/', async (req, res) => {
    const { name, email, password, address,role, subjectId, classId } = req.body;
    console.log(req.body);
if(role=='teacher'){
    try {
        // Check if the email already exists
        const emailExists = await Teacher.findOne({ where: { email: email } });
        console.log("emailExits is",emailExists)
        if (emailExists) return res.status(400).json({error:"Email Already Exits"});
       
       
        const hashedPassword = await bcrypt.hash(password, 10);

        const newTeacher = await Teacher.create({
            name: name,
            email: email,
            password: hashedPassword,
            address: address,
            role:role,
            subjectId: subjectId,
            classId: classId
        });

        res.status(201).json(newTeacher);
        
    } catch (error) {
        console.error(error);
        res.status(500).json("Internal Server Error");
    }
}
else if(role=='student'){
    try {
        // Check if the email already exists
        const emailExists = await Student.findOne({ where: { email: email } });
        console.log("emailExits is",emailExists)
        if (emailExists) return res.status(400).json({error:"Email Already Exits"});
        const hashedPassword = await bcrypt.hash(password, 10);

        const newStudent = await Student.create({
            name: name,
            email: email,
            password: hashedPassword,
            address: address,
            role:role,
            classId: classId
        });

         res.status(201).json(newStudent);
       
    } catch (error) {
        console.error(error);
        res.status(500).json("Internal Server Error");
    }

}
});
 router.get('/:id', async (req, res) => {
   const { id } = req.params;
   console.log("req data", req.params);
   
   try {
       // Log the ID being searched for
       console.log("ID to find:", id);
       
       const teacher = await Teacher.findByPk(id);
       
       if (teacher) {
           res.status(200).json(teacher); // Use status 200 for success
       } else {
           res.status(404).json({ error: "teacher not found" });
       }
   } catch (error) {
       // Log the error details for debugging
       console.error("Error fetching teacher:", error);
       res.status(400).json({ error: "failed to fetch teacher" });
   }
});

 router.delete('/:id',async(req,res)=>{
   const {id}=req.params;
   try{
      const deleteTeacher=await Teacher.destroy({where:{id}});
      if(deleteTeacher){

         res.status(200).send();
      }
      else{
         res.status(404).json({error:"teacher not found"});
      }
   }catch(error){
      res.status(400).json({error:"failed to delete subject" });
   }
 })
 router.put('/:id', async (req, res) => {
   const { id } = req.params;
   console.log("Request data", req.params);

   try {
       const [updatedRowsCount] = await Teacher.update(
           { status: 'active' }, // Set the new status
           {
               where: { id: id }, // Find the student by ID
           }
       );

       if (updatedRowsCount === 0) {
           return res.status(404).json({ message: "Student not found or no changes made." });
       }

       res.status(200).json({ message: "Student status updated successfully." });
   } catch (error) {
       console.error("Error updating student status:", error);
       res.status(500).json({ message: "Error updating student status.", error: error.message });
   }
});
router.put('/Inactive/:id', async (req, res) => {
   const { id } = req.params;
   console.log("Request data", req.params);

   try {
       const [updatedRowsCount] = await Teacher.update(
           { status: 'Inactive' }, // Set the new status
           {
               where: { id: id }, // Find the student by ID
           }
       );

       if (updatedRowsCount === 0) {
           return res.status(404).json({ message: "Student not found or no changes made." });
       }

       res.status(200).json({ message: "Student status updated successfully." });
   } catch (error) {
       console.error("Error updating student status:", error);
       res.status(500).json({ message: "Error updating student status.", error: error.message });
   }
});

router.put('/update/:id', async (req, res) => {
    const { id } = req.params; // Get the teacher ID from the URL
    console.log(id);
    const { name, address ,email,password} = req.body; // Get the updated data from the request body
    console.log("the upcoming data is",name,address,email,password);
    const hashedPassword=await bcrypt.hash(password,10);
    console.log("hashed password",hashedPassword);
    try {
        const [updated] = await Teacher.update(
            { name, address,email,password:hashedPassword }, // Fields to update
            {
                where: { id },
            }
        );

        if (!updated) {
            return res.status(404).json({ message: 'Teacher not found' });
        }
        console.log("updated data",updated);
        const updatedTeacher = await Teacher.findByPk(id); // Retrieve the updated teacher
        res.status(200).json(updatedTeacher); // Return the updated teacher data
    } catch (error) {
        res.status(400).json({ message: 'Error updating teacher', error: error.message });
    }
});

 module.exports=router;