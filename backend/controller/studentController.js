const service=require('../service/studentService.js');
exports.studentLogin=async(req,res)=>{
    try{
        const students=await service.studentLogin(req);
        res.json({students});
    }
    catch(error){
    res.json({error})
    }
}
exports.studentRegister=async(req,res)=>{
    try{
        const result=await service.studentRegister(req);
        res.json({result});
    }
    catch(error){
        res.json({error});
    }
}
exports.studentGet=async(req,res)=>{
    try{
          const result=await service.studentGet();
          res.json({result});
    }
    catch(error){
        res.json({error});
    }
}
exports.studentList=async(req,res)=>{
    try{
        const result=await service.studentList();
        res.json({result});
    }
    catch(error){
        res.json({error});
    }
}
exports.deleteStudent=async(req,res)=>{
    console.log(req.params.id);
    try{
       const result=await service.deleteStudent(req.params.id);
       res.json({result});
    }
    catch(error){
        res.json({error});
    }
}
exports.studentById=async(req,res)=>{
    console.log(req.params.id);
    try{
        const result=await service.studentById(req.params.id);
        res.json({result});
    }
    catch(error){
        res.json({error});
    }
}
exports.updateStudent = async (req, res) => {
    const { name, email, address, classId, password } = req.body;
    const studentId = req.params.id;

    try {
        // Call the service to update the student
        const result = await service.updateStudent(studentId, {
            name,
            email,
            address,
            classId,
            password
        });
        // Check the result from the service
        if (!result.status) {
            return res.status(400).json({ error: result.result });
        }
        // Return the updated student
        return res.status(200).json(result.result);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
};
exports.getStudentByClass=async(req,res)=>{
    const classId=req.params.id;
    try{
        const result =await service.getStudentByClass(classId);
        return res.status(200).json(result.result);
    }
    catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

exports.activeStudent=async(req,res)=>{
    const id=req.params.id;
    console.log(id);

    try{
        const result=await service.activeStudent(id);
        return res.status(200).json({result:result});
    }
    catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

exports.inactiveStudent=async(req,res)=>{
    const id=req.params.id;
    console.log(id);

    try{
        const result=await service.inactiveStudent(id);
        return res.status(200).json({result:result});
    }
    catch(error){
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}



