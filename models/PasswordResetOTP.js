const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const PasswordResetOTP = sequelize.define("PasswordResetOTP", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    otp: { type: DataTypes.STRING, allowNull: false },
    expiresAt: { type: DataTypes.DATE, allowNull: false },
    verified: { type: DataTypes.BOOLEAN, defaultValue: false }
});

module.exports = PasswordResetOTP;
