// // models/PurchaseItem.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const PurchaseItem = sequelize.define('PurchaseItem', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     purchaseId: { type: DataTypes.INTEGER, allowNull: false },
//     productId: { type: DataTypes.INTEGER, allowNull: false },
//     quantity: { type: DataTypes.INTEGER, allowNull: false },
//     purchasePrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
//     gstPercent: { type: DataTypes.DECIMAL(5, 2), allowNull: false, defaultValue: 0 },
//     gstAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     lineTotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 }
// });

// module.exports = PurchaseItem;



// models/PurchaseItem.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PurchaseItem = sequelize.define('PurchaseItem', {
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

    purchaseId: {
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

    purchasePrice: {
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

    lineTotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    }
});

module.exports = PurchaseItem;
