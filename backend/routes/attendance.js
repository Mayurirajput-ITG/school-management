const express = require('express');
const router = express.Router();
const Attendance = require('../models/attendence.js'); // Adjust the path to your model

router.post('/attendance', async (req, res) => {
    const { studentId, status } = req.body;

    try {
        // Create a new attendance record using Sequelize
        const attendanceRecord = await Attendance.create({ studentId, status });
        res.status(201).json({ message: 'Attendance recorded successfully', attendance: attendanceRecord });
    } catch (error) {
        console.error("Error recording attendance:", error);
        res.status(500).json({ message: 'Error recording attendance' });
    }
});

router.get('/attendance',async(req,res)=>{
    try{
        const attendence=await Attendance.findAll();
        res.status(201).json({message:"Attence record",attendence});
    }
    catch (error) {
        console.error("Error recording attendance:", error);
        res.status(500).json({ message: 'Error recording attendance' });
    }
})
router.get('/attendance/:studentId',async(req,res)=>{
    const {studentId}=req.params;
    try{
        const attendence=await Attendance.findOne( {where: {studentId} });
        res.status(201).json({message:"Attence record",attendence});
    }
    catch (error) {
        console.error("Error recording attendance:", error);
        res.status(500).json({ message: 'Error recording attendance' });
    }
})


module.exports = router;




