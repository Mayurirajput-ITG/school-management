const {DataTypes}=require('sequelize');
const  sequelize=require('../config/database.js');

const ShippingData = sequelize.define('shippingData', {
    // Define your fields here
    shipping_method: { 
        type: DataTypes.STRING 
    },
    minimal_weight: { 
        type: DataTypes.FLOAT 
    },
    maximum_weight: { type: DataTypes.FLOAT },
    country_code_iso_2: { type: DataTypes.STRING },
    province_code: { type: DataTypes.STRING },
    zone_code: { type: DataTypes.STRING },
    price: { type: DataTypes.FLOAT }
  });

  module.exports=ShippingData;