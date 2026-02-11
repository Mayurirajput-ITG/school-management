const Student=require('../models/student.js');
const Class = require('../models/class.js');
const bcrypt=require('bcryptjs');
const { updateStudent } = require('../controller/studentController.js');
exports.studentLogin=async(req,res)=>{
    const {name,email,password,address,classId}=req.body;
    console.log(req.body);
    try{
    const students=await Student.create({name,email,password,address,classId});
    return{
        status:true,
        result:students
    }
}catch(error){
    return{
        status:false,
        result:error,
    }
  }
}

exports.studentRegister=async(req,res)=>{
    const{name,email,password,address,classId}=req.body;
    try{

                const emailExists = await Student.findOne({ where: { email: email } });
                console.log("emailExits is",emailExists)
                if (emailExists) return res.status(400).json({error:"Email Already Exits"});
        
                const hashedPassword = await bcrypt.hash(password, 10);
        
                const students=await Student.create({...req.body,password:hashedPassword});
                return{
                    status:true,result: students
                }
            }

            catch(error){

                console.error(error);
                return{
                    status:false,
                    result:error
                }
            }
}
exports.studentGet=async(req,res)=>{
    try{
        const students= await Student.findAll({include :Class});
        return{
            status:true,
            result:students
        }
    }
    catch(error){
        console.log(error)
        return{
            status:false,
            result:error
        }
    }
}
exports.studentList=async(req,res)=>{
    try{
        const students=await Student.findAll({
                     attributes:['name']
                 })
        return{
            status:true,
            result:students
        }
    }catch(error){
        return{
        status:false,
        result:error
        }
    }
}

exports.deleteStudent=async(id)=>{
    try{
        const student=await Student.destroy({where:{id}});
            if(student){
                return{
                    status:true,
                    result:student
                }
            }else{
                return{
                   
                    status:false,
                    result:error
                }
            }
            }
    catch(error){
        console.log(error);
        return{
        status:false,
        result:error
        }
    }
}
exports.studentById=async(id)=>{
    try{
    const students=await Student.findByPk(id);
    console.log(students);
        if (students) {
            return{
                status:true,
                result:students
        }
        } else {
            return{
                
                status:false
               
            }
        }
    }catch(error){
        console.log(error);
        return{
        status:false,
        result:error
        }
    }
}
exports.updateStudent = async (id, data) => {
    const { email, password } = data;

    try {
        // Check if the email already exists
        const emailExists = await Student.findOne({ where: { email: email } });
        if (emailExists) {
            return {
                status: false,
                result: "Email already exists"
            };
        }
        // Hash the password if it's being updated
        if (password)
        {
            data.password = await bcrypt.hash(password, 10);
        }
        // Update the student
        const [updated] = await Student.update(data, {
            where: { id }
        });
        // Check if the update was successful
        if (!updated) {
            return {
                status: false,
                result: "Student not found or not updated"
            };
        }

        // Optionally, retrieve the updated student info
        const updatedStudent = await Student.findByPk(id);
        return {
            status: true,
            result: updatedStudent
        };
    } catch (error) {
        console.error(error);
        return {
            status: false,
            result: "Internal server error"
        };
    }
}
exports.getStudentByClass=async(id)=>{
    try{
        const { count, rows: students } = await Student.findAndCountAll({ where:{classId: id }});
                console.log("Students:", students);
                console.log("The is Count:", count);
                return {
                        status:true,
                        result:{students,count}
                }
    }catch(error){
        console.error(error);
        return {
            status: false,
            result: "Internal server error"
        };
    }
}
exports.activeStudent=async(id)=>{
      try{
        const [updatedRowsCount]= await Student.update({status:"active"},{
            where:{id}
        })
        if(updatedRowsCount===0){
            return {
                status:false,
                result:{ message:"student status not updated"}
            }
        }

        return {
            status:true,
            result:{ message: "Student status updated successfully." }
        }
      }
      catch(error){
        console.error(error);
        return {
            status: false,
            result: "Internal server error"
        };
    }
}
exports.inactiveStudent=async(id)=>{
    try{
      const [updatedRowsCount]= await Student.update({status:"inactive"},{
          where:{id}
      })
      if(updatedRowsCount===0){
          return {
              status:false,
              result:{ message:"student status not updated"}
          }
      }
      return {
          status:true,
          result:{ message: "Student status updated successfully." }
      }
    }
    catch(error){
      console.error(error);
      return {
          status: false,
          result: "Internal server error"
      };
  }
}