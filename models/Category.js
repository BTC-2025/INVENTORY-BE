// // models/Category.js
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Category = sequelize.define('Category', {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     name: { type: DataTypes.STRING, allowNull: false },
//     description: { type: DataTypes.STRING }
// });

// module.exports = Category;



// models/Category.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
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

    description: {
        type: DataTypes.STRING
    }
});

module.exports = Category;
