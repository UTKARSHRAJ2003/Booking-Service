'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
   await queryInterface.bulkInsert('bookings',
    [
      {
        flightId:1,
        userId:1,
        status:'BOOKED',
        totalPrice:5500,
        createdAt:new Date(),
        updatedAt: new Date()
      },
      {
        flightId:2,
        userId:2,
        status:'PENDING',
        totalPrice:4500,
        createdAt:new Date(),
        updatedAt: new Date()
      },
      {
        flightId:3,
        userId:3,
        status:'CANCELLED',
        totalPrice:7500,
        createdAt:new Date(),
        updatedAt: new Date()
      }


    ])
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
