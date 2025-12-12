// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const User = sequelize.define('User', {
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     email: {
//         type: DataTypes.STRING,
//         unique: true,
//         allowNull: false,
//         validate: { isEmail: true }
//     },
//     password: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     role: {
//         type: DataTypes.ENUM("admin", "manager", "inventory", "sales", "accountant"),
//         defaultValue: "sales"
//     }
// });

// module.exports = User;




const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: { isEmail: true }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM("admin", "manager", "inventory", "sales", "accountant"),
        defaultValue: "sales"
    },

    // ⭐ VERY IMPORTANT FOR MULTI-COMPANY
    companyId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = User;
