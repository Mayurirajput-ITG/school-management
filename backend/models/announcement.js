const {DataTypes}=require('sequelize');
const sequelize = require('../config/database.js');

const Announcement=sequelize.define('Announcement',{
    Date:{
        type:DataTypes.STRING,
        allowNull:true
    },
    title:{
          type:DataTypes.STRING,
          allowNull:true
    },
    type:{
        type:DataTypes.STRING,
        allowNull:true
    },
    classes:{
       type:DataTypes.STRING,
       allowNull:true
    }

})


module.exports = Announcement;