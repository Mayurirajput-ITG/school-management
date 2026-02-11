
const { sign } = require('jsonwebtoken');
const {loginService,signupService,deleteUserService,userListService,updateUserService}=require('../service/login.js')

const signup=async(req,res)=>{
    try{
          const result=await signupService(req,res);
         res.json({result})
    }
    catch(error){
      res.json({error})
    }
}
const login=async(req,res) => {
    try{
   const result=await loginService(req,res);
   return res.json({result})
    
}
    catch(error){
        return res.json({error})
    }

}
const deleteUser=async(req,res)=>{
    console.log(req.params.id);
    try{
        const result=await deleteUserService(req.params.id);
        return res.json({result});
    }
    catch(error){
        return res.json({error})
    }
}
const userList=async(req,res)=>{
    try{
        const result=await userListService(req,res);
        return res.json({result});
    }
    catch(error){
        return res.json({error})
    }
}
const updateUser=async(req,res)=>{
    const {id}=req.params.id;
    console.log()
    const {email,password}=req.body
    try{
       const result=await updateUserService(id,{
        email,
        password
       });
       return res.json({result});
    }
    catch(error){
       return res.json({error});
    }
}
module.exports={signup,login,deleteUser,userList,updateUser}