// // models/Sale.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Sale = sequelize.define('Sale', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     billNo: { type: DataTypes.STRING, allowNull: false, unique: true },
//     customerId: { type: DataTypes.INTEGER },
//     saleDate: { type: DataTypes.DATEONLY, allowNull: false },
//     subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     gstAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     discountAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     paymentMode: {
//         type: DataTypes.ENUM('cash', 'card', 'upi', 'credit'),
//         allowNull: false,
//         defaultValue: 'cash'
//     },
//     paymentStatus: {
//         type: DataTypes.ENUM('paid', 'partial', 'unpaid'),
//         allowNull: false,
//         defaultValue: 'paid'
//     }
// });

// module.exports = Sale;



// models/Sale.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sale = sequelize.define('Sale', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    // ⭐ MULTI-COMPANY FIELD (VERY IMPORTANT)
    companyId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    billNo: {
        type: DataTypes.STRING,
        allowNull: false
        // ❗ Not unique globally — different companies can have same billNo
    },

    customerId: {
        type: DataTypes.INTEGER
    },

    saleDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },

    gstAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },

    discountAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },

    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },

    paymentMode: {
        type: DataTypes.ENUM('cash', 'card', 'upi', 'credit'),
        allowNull: false,
        defaultValue: 'cash'
    },

    paymentStatus: {
        type: DataTypes.ENUM('paid', 'partial', 'unpaid'),
        allowNull: false,
        defaultValue: 'paid'
    }
});

module.exports = Sale;
