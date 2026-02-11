'use strict';

/** @type {import('sequelize-cli').Migration} */
const bcrypt=require('bcryptjs');
module.exports = {
  up: async(queryInterface, Sequelize) => {
    const hashedPassword=await bcrypt.hash('admin@123',10);
    return queryInterface.bulkInsert('Admins', [
      {
       
        email: 'admin@gmail.com.com',
        password:hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Admins', null, {});
  }
};
