// // models/Customer.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Customer = sequelize.define('Customer', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     name: { type: DataTypes.STRING, allowNull: false },
//     phone: { type: DataTypes.STRING },
//     email: { type: DataTypes.STRING },
//     address: { type: DataTypes.STRING },
//     gstNumber: { type: DataTypes.STRING }
// });

// module.exports = Customer;





// models/Customer.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Customer = sequelize.define('Customer', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    // ⭐ MULTI-COMPANY SECURITY
    companyId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    phone: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    address: { type: DataTypes.STRING },
    gstNumber: { type: DataTypes.STRING }
});

module.exports = Customer;
