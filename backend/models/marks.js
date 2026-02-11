const {DataTypes}=require('sequelize');
const  sequelize=require('../config/database.js');

const Marks = sequelize.define('Marks', {
    studentId: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    marks: {
        type: DataTypes.JSON,
        allowNull: false,
    },
});

module.exports=Marks;