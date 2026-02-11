
const { where } = require('sequelize');
const New = require('../models/new');
const bcrypt = require('bcryptjs');
const signupService= async (req, res) => {
    const { email, password } = req.body;
    console.log("data is..............................")
    try {
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10); // Await the hashing process

        // Insert the user into the database
        const result = await New.create({ email, password: hashedPassword });

        // Return a successful response
        return res.status(201).json({
            status: true,
            result: result
        });
    } catch (error) {
        // Handle errors
        console.error('Signup error:', error);
        return res.status(500).json({
            status: false,
            result: error.message
        });
    }
};

const loginService = async (req, res) => {
    const { email, password } = req.body;

    console.log("the request body is",req.body);
    try {
        // Find admin by email
        const admin = await New.findOne({ where: { email } });

        // Check if admin exists
        if (!admin) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Compare passwords
      
        console.log(admin.password);
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Success
        return res.status(200).json({ message: 'Login successful', admin });
    } catch (error) {
        // Handle errors
        console.error(error);
        return res.status(500).json({ message: 'Internal server error', error });
    }
};

const deleteUserService=async(id)=>{
try{
   const user=await New.destroy({where:{id}});
   if(user){
    return res.status(201).json({
    status: true,
    result: user
});
   }
}
catch(error){
    return res.status(500).json({
        status: false,
        result: error.message
    });
}
}

const userListService=async(req,res)=>{
    try{
        const user=await New.findAll();
        return {
            status:true,
            result:user
        }
    } catch(error){
        return{
            status:true,
            result:error
        }
    }
}

const updateUserService=async(id,data)=>{
    const{email,password}=data;
    try{
        const emailExits=await New.findOne({where:{email:email}});
        if(emailExits){
             return{
                status:false,
                result:"email already exits",
             }
        }

        if(password){
            data.password=bcrypt.hash(password,10);
        }
       const [updated]=await New.update(data,{where:{id}});
       if(!updated){
        return{
            status:false,
            result:"Data not updated"
        }}

        const updatedStudent = await New.findByPk(id);
        return {
            status: true,
            result: updatedStudent
        };
       
       }
    catch(error){
        return{
        status:false,
        result:error
        }
    }

       
    }

module.exports={signupService,loginService,deleteUserService,userListService,updateUserService}