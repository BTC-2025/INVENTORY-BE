// // models/Purchase.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Purchase = sequelize.define('Purchase', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     supplierId: { type: DataTypes.INTEGER, allowNull: false },
//     invoiceNumber: { type: DataTypes.STRING, allowNull: false },
//     purchaseDate: { type: DataTypes.DATEONLY, allowNull: false },
//     subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     gstAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     discountAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 }
// });

// module.exports = Purchase;



// models/Purchase.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Purchase = sequelize.define('Purchase', {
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

    supplierId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    invoiceNumber: {
        type: DataTypes.STRING,
        allowNull: false
    },

    purchaseDate: {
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
    }
});

module.exports = Purchase;
