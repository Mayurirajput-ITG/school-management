const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const csvParser = require("csv-parser");
const loginRoutes=require('./routes/loginRoutes.js')
 const authRoutes = require('./routes/auth');
 const teacherRoutes=require('./routes/teacherRoutes')
 const studentRoutes=require('./routes/studentRoutes')
 const classRoutes=require('./routes/classRoutes.js')
 const subjectRoutes=require('./routes/subjectRoutes.js')
 const attendanceRoutes=require('./routes/attendance.js')
 const marksRoutes=require('./routes/marksRoutes.js')
 const announcementRoutes=require('./routes/announcement.js')
 const Class=require('./models/class.js');
 const Student = require('./models/student.js');
const Marks=require('./models/marks.js')
const Admin=require('./models/admin.js')
const ShippingData=require('./models/ShippingData.js')
const sequelize = require('./config/database');
const Teacher = require('./models/teacher.js');
const db = require('./database/db.js');
dotenv.config();

const fs=require('fs');
const app = express();
// const multer  = require('multer');
// const path = require('path');
// const parentDirectory = path.join(__dirname, "/utils");
// console.log("pare",parentDirectory);
// app.use('/images', express.static(path.join(__dirname, 'images')));
// const storage=multer.diskStorage({
//     destination: function (req, file, cb) {
//        return cb(null,"./images");
//       },
//       filename: function (req, file, cb) {
//        return cb(null,`${Date.now()}-${file.originalname}`);
//       },
// })
// const upload = multer({ storage: storage })

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:false}))
 app.use('/api',loginRoutes);
 app.use('/api/auth', authRoutes);
 app.use('/api/teachers',teacherRoutes);
 app.use('/api/student',studentRoutes);
 app.use('/api', classRoutes); 
 app.use('/api',subjectRoutes);
 app.use('/api',attendanceRoutes);
 app.use('/api',marksRoutes);
 app.use('/api/announcement',announcementRoutes);
 

const multer  = require('multer');
const path = require('path');
const storage = multer.diskStorage({
    destination: function (req, file, cb) 
    {
      cb(null, path.join(__dirname, 'upload')); // Ensure this directory exists
    },
    filename: function (req, file, cb) {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  });
const upload = multer({ storage });
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
     if (!req.file) {
       return res.status(400).json({ status: false, message: "No file uploaded." });
     }
 
     console.log("Uploaded file:", req.file);
 
     const filePath = req.file.path;
     console.log("here the file path",filePath);
     const rows = [];
 

     fs.createReadStream(filePath)
       .pipe(csvParser())
       .on("data", (row) => {
        rows.push({
            shipping_method: row.shipping_method,
            minimal_weight: row.minimal_weight,
            maximum_weight: row.maximum_weight,
            country_code_iso_2: row.country_code_iso_2,
            province_code: row.province_code,
            zone_code: row.zone_code,
            price: row.price
          });
       })
       .on("end", async () => {
         console.log("CSV file parsed successfully:", rows);
 
         try {
           await ShippingData.bulkCreate(rows);

           console.log("Data inserted into the database successfully.");
           res.status(200).json({
             status: true,
             message: "File uploaded and data inserted successfully!",
           });
         } catch (dbError) {
           console.error("Database error:", dbError);
           res.status(500).json({
             status: false,
             message: "Failed to insert data into the database.",
           });
         } finally {
           fs.unlinkSync(filePath);
         }
       })
       .on("error", (error) => {
         console.error("Error reading the CSV file:", error);
         res.status(500).json({ status: false, message: "Error processing the file." });
       });
   } catch (error) {
     console.error("Error handling upload:", error);
     res.status(500).json({ status: false, message: "Server error." });
   }
});
 
// app.post('/upload', upload.single('image'), async (req, res, next) =>{

//     console.log(req.body);
//     console.log(req.file);
//     console.log(req.body.id);
//     const id=req.body.id;
//     console.log("the is is",id);
//     console.log("the file path is ",req.file.path);
   
//     try{
//     const image=await Admin.update({image:req.file.path},{where:{id:id}});
//     res.json({status:true,result:image});
// }
//     catch(error){

//         res.json({status:false,result:error});
//     }
    

//  })

// app.post('/upload', upload.single('image'), async (req, res, next) => {
//     console.log(req.body);
//     console.log(req.file);

//     const id = req.body.id; // Assuming the ID is sent in the body
//     console.log("The ID is", id);
    
//     if (!req.file) {
//         return res.status(400).json({ status: false, result: "No file uploaded." });
//     }

//     const filePath = req.file.path.replace(/\\/g, '/'); // Ensure the path uses forward slashes
//     console.log("The file path is ", filePath);
    
//     try {
//         const imageUpdate = await Admin.update(
//             { image: filePath }, // Update the image path
//             { where: { id: id } } // Find the Admin by id
//         );
//         res.json({ status: true, result: imageUpdate });
//     } catch (error) {
//         console.error("Error updating image: ", error);
//         res.status(500).json({ status: false, result: error.message });
//     }
// });

//  app.get('/getImage/:id',async(req,res)=>{
//     const {id}=req.params;
//     console.log("the get id is",id);
//     try{
//           const image=await Admin.findByPk(id);
//           console.log(image);
//           if(image){
//          res.json({result:image});
//         }
//     }
//     catch(error){
//         return{
//             status:false,
//             result:error
//           }
//     }
  
//  })

app.get('/getImage/:id', async (req, res) => {
    const id = req.params.id; // Get the ID from the request parameters
    try {
        // Fetch the admin data by ID
        const adminData = await Admin.findOne({ where: { id: id } });
        if (!adminData) {
            return res.status(404).json({ status: false, result: "Admin not found." });
        }
        
        // Assuming adminData.image contains the relative path to the image
        const imagePath = adminData.image.replace(/\\/g, '/'); // Replace backslashes if needed
        const fullImageUrl = `http://localhost:5000/${imagePath}`; // Construct the full URL
        
        res.json({ status: true, result: { imageUrl: fullImageUrl } });
    } catch (error) {
        console.error("Error fetching image: ", error);
        res.status(500).json({ status: false, result: error.message });
    }
});
 app.get('/api/classesCount', async (req, res) => {
    try {
        const {count} = await Class.findAndCountAll();
        
        res.json({count});
        console.log({count});
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch count' });
    }
});
app.get('/api/studentsCount',async(req,res)=>{
    try {
        const {count} = await Student.findAndCountAll();
        
        res.json({count});
        console.log({count});
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch count' });
    }
})
app.get('/api/teachersCount',async(req,res)=>{
    try {
        const {count} = await Teacher.findAndCountAll();
        
        res.json({count});
        console.log({count});
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch count' });
    }
})
// Assuming you have an Express app and a database connection
app.get('/api/top-performers', async (req, res) => {
    try {
      
        const students=await Student.findAll();
        console.log("fetch All students",students);
        
        const performers = await Promise.all(students.map(async (student) => {
           
            const marksResponse=await Marks.findOne({where:{studentId:student.id}});
            console.log("markResponse is",marksResponse);
        
            const marksData = marksResponse ? marksResponse.marks : {}; // Assuming marks is an object
            console.log("marks data is",marksData);
            const totalMarks = Object.values(marksData).reduce((sum, mark) => sum + Number(mark), 0);
            console.log("total marks",totalMarks);
            const maxMarks = Object.keys(marksData).length * 100; // Assuming each subject is out of 100
            console.log("maxMarks",maxMarks);
            const percentage = maxMarks ? (totalMarks / maxMarks) * 100 : 0; // Avoid division by zero
            console.log("percentage",percentage);

           
            return {
                id: student.id,
                name: student.name,
                email:student.email,
                classId:student.classId,
                percentage,
            };
        }));

        // Sort by percentage
       
        const sortedPerformers = performers.sort((a, b) => b.percentage - a.percentage);
        console.log("sortedPerformers",sortedPerformers);
        
        // Assign ranks
        const rankedPerformers = sortedPerformers.map((performer, index) => ({
            ...performer,
            rank: index + 1,
        }));
        console.log("ranked performer",rankedPerformers);
        res.json(rankedPerformers);
    } catch (error) {
        console.error("Error fetching top performers:", error);
        res.status(500).json({ error: "Error fetching top performers" });
    }
});

const PORT = process.env.PORT || 5000;
sequelize.sync();
app.listen(PORT, () => 
    {
    console.log(`Server is running on port ${PORT}`);
});
