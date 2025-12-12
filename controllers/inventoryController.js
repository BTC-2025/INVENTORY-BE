// // controllers/inventoryController.js
// const { Product } = require('../models');
// const { Op, Sequelize } = require("sequelize");

// // exports.getLowStockProducts = async (req, res) => {
// //     try {
// //         const products = await Product.findAll({
// //             where: {
// //                 stock: { $lte: Product.sequelize.literal('"Product"."minStockLevel"') }
// //             }
// //         });
// //         res.json(products);
// //     } catch (err) {
// //         console.error('Low stock error:', err);
// //         res.status(500).json({ message: 'Failed to fetch low stock products', error: err.message });
// //     }
// // };


// exports.getLowStockProducts = async (req, res) => {
//     try {
//         const products = await Product.findAll({
//             where: {
//                 stock: {
//                     [Op.lte]: Sequelize.col("minStockLevel")
//                 }
//             }
//         });

//         res.json(products);
//     } catch (err) {
//         console.error("Low stock error:", err);
//         res.status(500).json({
//             message: "Failed to fetch low stock products",
//             error: err.message
//         });
//     }
// };

// exports.getStockSummary = async (req, res) => {
//     try {
//         const products = await Product.findAll();
//         const summary = products.map(p => ({
//             id: p.id,
//             name: p.name,
//             stock: p.stock,
//             purchasePrice: p.purchasePrice,
//             salePrice: p.salePrice,
//             stockValue: Number(p.stock) * Number(p.purchasePrice)
//         }));
//         res.json(summary);
//     } catch (err) {
//         console.error('Stock summary error:', err);
//         res.status(500).json({ message: 'Failed to fetch stock summary', error: err.message });
//     }
// };



// controllers/inventoryController.js
const { Product } = require('../models');
const { Op, Sequelize } = require("sequelize");

// ==========================================
// LOW STOCK PRODUCTS (Company Scoped)
// ==========================================
exports.getLowStockProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            where: {
                companyId: req.companyId,  // ⭐ company isolation
                stock: {
                    [Op.lte]: Sequelize.col("minStockLevel")
                }
            }
        });

        res.json(products);
    } catch (err) {
        console.error("Low stock error:", err);
        res.status(500).json({
            message: "Failed to fetch low stock products",
            error: err.message
        });
    }
};

// ==========================================
// STOCK SUMMARY (Company Scoped)
// ==========================================
exports.getStockSummary = async (req, res) => {
    try {
        const products = await Product.findAll({
            where: { companyId: req.companyId }  // ⭐ company isolation
        });

        const summary = products.map(p => ({
            id: p.id,
            name: p.name,
            stock: p.stock,
            purchasePrice: p.purchasePrice,
            salePrice: p.salePrice,
            stockValue: Number(p.stock) * Number(p.purchasePrice)
        }));

        res.json(summary);

    } catch (err) {
        console.error("Stock summary error:", err);
        res.status(500).json({
            message: "Failed to fetch stock summary",
            error: err.message
        });
    }
};
