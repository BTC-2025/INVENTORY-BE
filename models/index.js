// // models/index.js
// const sequelize = require('../config/database');
// const Category = require('./Category');
// const Product = require('./Product');
// const Supplier = require('./Supplier');
// const Customer = require('./Customer');
// const Purchase = require('./Purchase');
// const PurchaseItem = require('./PurchaseItem');
// const Sale = require('./Sale');
// const SaleItem = require('./SaleItem');
// const User = require('./User');
// const Company = require('./Company')

// // Associations

// Company.hasMany(User, { foreignKey: "companyId" });
// Company.hasMany(Product, { foreignKey: "companyId" });
// Company.hasMany(Supplier, { foreignKey: "companyId" });
// Company.hasMany(Customer, { foreignKey: "companyId" });
// Company.hasMany(Purchase, { foreignKey: "companyId" });
// Company.hasMany(PurchaseItem, { foreignKey: "companyId" });
// Company.hasMany(Sale, { foreignKey: "companyId" });
// Company.hasMany(SaleItem, { foreignKey: "companyId" });



// Category.hasMany(Product, { foreignKey: 'categoryId' });
// Product.belongsTo(Category, { foreignKey: 'categoryId' });

// Supplier.hasMany(Purchase, { foreignKey: 'supplierId' });
// Purchase.belongsTo(Supplier, { foreignKey: 'supplierId' });

// Customer.hasMany(Sale, { foreignKey: 'customerId' });
// Sale.belongsTo(Customer, { foreignKey: 'customerId' });

// Purchase.hasMany(PurchaseItem, { foreignKey: 'purchaseId', as: 'items' });
// PurchaseItem.belongsTo(Purchase, { foreignKey: 'purchaseId' });
// PurchaseItem.belongsTo(Product, { foreignKey: 'productId' });
// Product.hasMany(PurchaseItem, { foreignKey: 'productId' });

// Sale.hasMany(SaleItem, { foreignKey: 'saleId', as: 'items' });
// SaleItem.belongsTo(Sale, { foreignKey: 'saleId' });
// SaleItem.belongsTo(Product, { foreignKey: 'productId' });
// Product.hasMany(SaleItem, { foreignKey: 'productId' });

// module.exports = {
//     sequelize,
//     Category,
//     Product,
//     Supplier,
//     Customer,
//     Purchase,
//     PurchaseItem,
//     Sale,
//     SaleItem,
//     User
// };


const sequelize = require('../config/database');

// Load all models
const Category = require('./Category');
const Product = require('./Product');
const Supplier = require('./Supplier');
const Customer = require('./Customer');
const Purchase = require('./Purchase');
const PurchaseItem = require('./PurchaseItem');
const Sale = require('./Sale');
const SaleItem = require('./SaleItem');
const User = require('./User');
const Company = require('./Company');
const PasswordResetOTP = require('./PasswordResetOTP')

// =======================
// Company Associations
// =======================

Company.hasMany(User, { foreignKey: "companyId" });
User.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(Product, { foreignKey: "companyId" });
Product.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(Supplier, { foreignKey: "companyId" });
Supplier.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(Customer, { foreignKey: "companyId" });
Customer.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(Purchase, { foreignKey: "companyId" });
Purchase.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(PurchaseItem, { foreignKey: "companyId" });
PurchaseItem.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(Sale, { foreignKey: "companyId" });
Sale.belongsTo(Company, { foreignKey: "companyId" });

Company.hasMany(SaleItem, { foreignKey: "companyId" });
SaleItem.belongsTo(Company, { foreignKey: "companyId" });

// =======================
// Other associations
// =======================

Category.hasMany(Product, { foreignKey: 'categoryId' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

Supplier.hasMany(Purchase, { foreignKey: 'supplierId' });
Purchase.belongsTo(Supplier, { foreignKey: 'supplierId' });

Customer.hasMany(Sale, { foreignKey: 'customerId' });
Sale.belongsTo(Customer, { foreignKey: 'customerId' });

Purchase.hasMany(PurchaseItem, { foreignKey: 'purchaseId', as: 'items' });
PurchaseItem.belongsTo(Purchase, { foreignKey: 'purchaseId' });
PurchaseItem.belongsTo(Product, { foreignKey: 'productId' });
Product.hasMany(PurchaseItem, { foreignKey: 'productId' });

Sale.hasMany(SaleItem, { foreignKey: 'saleId', as: 'items' });
SaleItem.belongsTo(Sale, { foreignKey: 'saleId' });
SaleItem.belongsTo(Product, { foreignKey: 'productId' });
Product.hasMany(SaleItem, { foreignKey: 'productId' });

Company.hasMany(Category, { foreignKey: "companyId" });
Category.belongsTo(Company, { foreignKey: "companyId" });

User.hasMany(PasswordResetOTP, { foreignKey: "userId" });
PasswordResetOTP.belongsTo(User, { foreignKey: "userId" });


// =======================
// Export All Models
// =======================

module.exports = {
    sequelize,
    Category,
    Product,
    Supplier,
    Customer,
    Purchase,
    PurchaseItem,
    Sale,
    SaleItem,
    User,
    Company,
    PasswordResetOTP
};
