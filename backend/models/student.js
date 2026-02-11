const {DataTypes}=require('sequelize');
const  sequelize=require('../config/database.js')
const Class = require('../models/class.js');
const Student=sequelize.define('student',{
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    address:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    role: {
           type:  DataTypes.ENUM('student','teacher'),
           defaultValue: 'student',
    },
    email:{
        type:DataTypes.STRING,
        allowNull:true,
    },
    password:{
        type:DataTypes.STRING,
        allowNull:true,
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive'),
        defaultValue: 'inactive'
    }
    
})
 Student.belongsTo(Class, { foreignKey: 'classId' });

module.exports=Student;