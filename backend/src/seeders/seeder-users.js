'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        // email: "DataTypes.STRING",
        //     password: "DataTypes.STRING",
        //     firstName: "DataTypes.STRING",
        //     lastName: "DataTypes.STRING",
        //     address: "DataTypes.STRING",
        //     gender: D"ataTypes.BOOLEAN",
        //     roleId: "DataTypes.STRING",
        //     phoneNumber: "DataTypes.STRING",
        //     positionId: "DataTypes.STRING",
        //     image: "DataTypes.STRING",
        return queryInterface.bulkInsert('Users', [
            {
                email: 'admin@gmail.com',
                password: '123456',
                firstName: 'Lucian',
                lastName: 'Pham',
                address: 'Thành phố Huế',
                gender: 1,
                typeRole: 'ROLE',
                keyRole: 'R1',
                phoneNumber: '123456789',
                positionId: 'P1',
                image: '',
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ]);
    },

    async down(queryInterface, Sequelize) {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
    },
};
