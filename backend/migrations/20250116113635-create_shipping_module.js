'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Shipping', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      shipping_method: Sequelize.STRING,
      minimal_weight: Sequelize.STRING,
      maximum_weight: Sequelize.STRING,
      country_code_iso_2: Sequelize.STRING,
      province_code: Sequelize.STRING,
      zone_code: Sequelize.STRING,
      price: Sequelize.STRING,
      createdAt: Sequelize.DATE,
      updatedAt: Sequelize.DATE,
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Shipping');
  },
};