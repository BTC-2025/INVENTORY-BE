// // models/Product.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Product = sequelize.define('Product', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     name: { type: DataTypes.STRING, allowNull: false },
//     sku: { type: DataTypes.STRING, unique: true },
//     categoryId: { type: DataTypes.INTEGER },
//     purchasePrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     salePrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
//     gstPercent: { type: DataTypes.DECIMAL(5, 2), allowNull: false, defaultValue: 0 },
//     stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
//     minStockLevel: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
//     unit: { type: DataTypes.STRING, allowNull: false, defaultValue: 'pcs' },
//     isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
// });

// module.exports = Product;





// models/Product.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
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

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    // SKU should only be unique *per company*, NOT globally
    sku: {
        type: DataTypes.STRING,
        allowNull: true
    },

    categoryId: {
        type: DataTypes.INTEGER
    },

    purchasePrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },

    salePrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },

    gstPercent: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0
    },

    stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },

    minStockLevel: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },

    unit: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'pcs'
    },

    isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
});

module.exports = Product;
