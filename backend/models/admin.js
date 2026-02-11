const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const Admin = sequelize.define('Admin', {
    email: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    role: {
        type: DataTypes.ENUM('admin', 'teacher'),
        defaultValue: 'admin',
    },
}, {
    tableName: 'Admins', // Specify the table name here
    timestamps: true, // Enable timestamps for createdAt and updatedAt
});

module.exports = Admin;