const express = require('express');
const router = express.Router();
const {signup,login,deleteUser,userList,updateUser}=require('../controller/login.js');

router.post('/newLogin',login);
router.post('/singup',signup);
router.delete('/deleteUser/:id',deleteUser);
router.get('/listuser',userList);
router.put('/updateUser/:id',updateUser)
module.exports=router;