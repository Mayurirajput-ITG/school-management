const express=require('express');
const router=express.Router();

const Marks=require('../models/marks.js');
const { error } = require('../validators/adminValidation.js');


router.post('/marks', async (req, res) => {
    const { studentId, marks } = req.body;
    console.log("student id and marks are",req.body);
    try {
        const newMarks = await Marks.create({ studentId, marks });
        res.status(201).send({ message: 'Marks saved successfully!', newMarks });
    } catch (error) {
        res.status(500).send({ message: 'Error saving marks', error });
    }
});

// router.get('/marks/:id',async(req,res)=>{
//     try{
//         const newMarks=Marks.findByPk({studentId:id});
//         if(newMarks){
//             res.status(201).send({ message: 'Marks get successfully!', newMarks });
//         }
//         // res.status(201).send({ message: 'Marks get successfully!', newMarks });
//         res.status(400).send({ message: 'id not fount', error});
//     } catch (error) {
//         res.status(500).send({ message: 'Error geting marks', error});
//     }
// })
router.get('/marks/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;

        // Fetch the marks from the database
        const marks = await Marks.findOne({ where: { studentId } });

        if (!marks) {
            return res.status(404).json({ message: 'Marks not found for this student.' });
        }

        res.json(marks);
    } catch (error) {
        console.error("Error fetching marks:", error);
        res.status(500).json({ message: 'Server error' });
    }
});
module.exports=router;