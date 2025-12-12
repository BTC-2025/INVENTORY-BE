// // models/Supplier.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Supplier = sequelize.define('Supplier', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     name: { type: DataTypes.STRING, allowNull: false },
//     phone: { type: DataTypes.STRING },
//     email: { type: DataTypes.STRING },
//     address: { type: DataTypes.STRING },
//     gstNumber: { type: DataTypes.STRING }
// });

// module.exports = Supplier;





// models/Supplier.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Supplier = sequelize.define('Supplier', {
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

module.exports = Supplier;
