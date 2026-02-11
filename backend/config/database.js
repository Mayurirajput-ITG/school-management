const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
console.log("HOST",process.env.DB_HOST)
dotenv.config();
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql', 
    logging: console.log, // This enables logging
});

module.exports = sequelize;
