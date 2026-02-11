const express = require('express');
const router = express.Router();
const db = require('../database/db.js'); // Adjust path as necessary
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const Student=require('../models/student.js');
const Teacher=require('../models/teacher.js');
require('dotenv').config();
router.post('/login', async(req, res) => {
    const { email, password,role } = req.body;
    console.log(req.body);

    const queries = {
        admin: 'SELECT * FROM admins WHERE email=?',
        student: 'SELECT * FROM students WHERE email=?',
        teacher: 'SELECT * FROM teachers WHERE email=?',
    };
    // Check each role one by one

    const checkRoles = (roleKeys) => {
        if (roleKeys.length === 0) {
            return res.json({ loginStatus: false, Error: "Wrong email or password" });
        }
        const role = roleKeys[0];
        const sql = queries[role];
        db.query(sql, [email], async(err, result) => {
            if (err) {
                console.error(`Error querying ${role}:`, err);
                return res.status(500).json({ loginStatus: false, Error: "Query error" });
            }
            if (result.length > 0) {
            const user = result[0];
         const isMatch= await bcrypt.compare(password, user.password);
            console.log("is password metch",isMatch);
            if (isMatch) {
                const token = jwt.sign({ role: user.role, email: user.email }, "mayurirajput236", { expiresIn: "5d" });
                res.cookie("token", token);
                return res.json({ loginStatus: true, token, role: user.role, email: user.email, result });
            } else {
                return res.json({ loginStatus: false, Error: "Wrong email or password" });
            }
        }
            checkRoles(roleKeys.slice(1));
        });
    };

    checkRoles(Object.keys(queries));
});

router.post('/forgetPassword',async(req,res)=>
    {
    const {email} = req.body;
    console.log("the email is ",email);
    const queries = {
        admin: 'SELECT * FROM admins WHERE email=?',
        student: 'SELECT * FROM students WHERE email=?',
        teacher: 'SELECT * FROM teachers WHERE email=?',
    };
    const checkRoles = (roleKeys) => {
        if (roleKeys.length === 0) {
            return res.json({ loginStatus: false, Error: "Wrong email or password" });
        }

        const role = roleKeys[0];
        const sql = queries[role];

        db.query(sql, [email], (err, result) => {
            if (err) {
                console.error(`Error querying ${role}:`, err);
                return res.status(500).json({ loginStatus: false, Error: "Query error" });
            }

            if (result.length > 0) {
            const user = result[0];
          
            if (user) {
                const token = jwt.sign({ role: user.role, email: user.email ,id:user.id}, "mayurirajput236", { expiresIn: "5d" });
                res.cookie("token", token);
                const transporter = nodemailer.createTransport({
                    host: 'smtp.gmail.com',
                    port: 465,
                   secure: true, 
                    auth: {
                        user: 'no-reply@pangalink.net',
                        pass: 'Kvtja286' 
                    }
                  });                            
                  var mailOptions = {
                    from:  '<no-reply@pangalink.net>',
                    to: `${email}`,
                    subject: 'forget password',
                    text: `http://localhost:3000/reset-password/${user.id}/${user.email}/${token}/${user.role}`
                  };
                  transporter.sendMail(mailOptions, function(error, info){
                    if (error) {
                      console.log(error);
                    } else {
                    //   return res.send({status:"success"});
                    console.log("Server is ready to take our messages");
                    }
                  });
                 return res.json({ loginStatus: true, token, role: user.role,id:user.id, email: user.email, result ,link:`http://localhost:5000/reset-password/${user.id}/${token}`});
                 
            } else {
                return res.json({ loginStatus: false, Error: "Wrong email or password" });
            }
        }

       
            checkRoles(roleKeys.slice(1));
        });
    };

    checkRoles(Object.keys(queries));
})

router.post('/reset-password/:id/:email/:token/:role',async(req,res)=>{
    const {id,email,token,role}=req.params;
    console.log(id ,"and",token,email,role);
    const{password}=req.body;
    console.log(req.body);

    jwt.verify(token,"mayurirajput236",(err,result)=>{
        if(err){
            return res.json({status:"error with token"})
        }
        else{
        bcrypt.hash(password,10).then(hash=>{
           console.log(hash);
           if (role === 'admin') {
            const query = 'UPDATE admins SET password = ? WHERE email = ?';
            
            db.query(query, [hash, email], (error, results) => {
              if (error) {
                return {
                  status: false,
                  result: { Error: error.message }
                };
              }
          
              if (results.affectedRows === 0) {
                return {
                  status: false,
                  result: { Error: "Admin not found" }
                };
              }
          
              return {
                status: true,
                result: { message: "Password updated successfully" }
              };
            });
          }
           
          else if(role=='student'){
            const update= Student.update({password:hash},{ where:{email:email}});
            if(!update){
                return{
                    status:false,
                    result:{Error:"user not found"}
                }
            }
            return{
                status:true,
                result:{message:"user updated successfully",update}
            }
           }
           else if(role=='teacher'){
            const update= Teacher.update({password:hash},{ where:{email:email}});
            if(!update){
                return{
                    status:false,
                    result:{Error:"user not found"}
                }
            }
            return{
                status:true,
                result:{message:"user updated successfully",update}
            }
           }

        }).catch(err=>{
            console.log(err);
        })
            
        }
    })

})



module.exports = router;


