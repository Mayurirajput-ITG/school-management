const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');


const Attendance=sequelize.define('Attendance', {
    studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('present', 'absent'), 
        allowNull: false,
    }
});


module.exports = Attendance;
