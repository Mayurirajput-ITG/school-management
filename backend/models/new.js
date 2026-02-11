const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const New = sequelize.define('New', {
    email: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: true,
    }
    
}, {
    tableName: 'New', // Specify the table name here
    timestamps: true, // Enable timestamps for createdAt and updatedAt
});

module.exports = New;