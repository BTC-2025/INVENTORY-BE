// // models/SaleItem.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const SaleItem = sequelize.define('SaleItem', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     saleId: { type: DataTypes.INTEGER, allowNull: false },
//     productId: { type: DataTypes.INTEGER, allowNull: false },
//     quantity: { type: DataTypes.INTEGER, allowNull: false },
//     salePrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
//     gstPercent: { type: DataTypes.DECIMAL(5, 2), allowNull: false, defaultValue: 0 },
//     gstAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     discountAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     lineTotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 }
// });

// module.exports = SaleItem;


// models/SaleItem.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SaleItem = sequelize.define('SaleItem', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    // ⭐ MULTI-COMPANY FIELD
    companyId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    saleId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    salePrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    gstPercent: {
        type: DataTypes.DECIMAL(5, 2),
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

    lineTotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    }
});

module.exports = SaleItem;
