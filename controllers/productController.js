// // controllers/productController.js
// const { Product, Category } = require('../models');

// exports.createProduct = async (req, res) => {
//     try {
//         const product = await Product.create(req.body);
//         res.status(201).json(product);
//     } catch (err) {
//         console.error('Create product error:', err);
//         res.status(500).json({ message: 'Failed to create product', error: err.message });
//     }
// };

// exports.getProducts = async (req, res) => {
//     try {
//         const products = await Product.findAll({ include: Category });
//         res.json(products);
//     } catch (err) {
//         console.error('Get products error:', err);
//         res.status(500).json({ message: 'Failed to fetch products', error: err.message });
//     }
// };

// exports.updateProduct = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await Product.update(req.body, { where: { id } });
//         const updated = await Product.findByPk(id);
//         res.json(updated);
//     } catch (err) {
//         console.error('Update product error:', err);
//         res.status(500).json({ message: 'Failed to update product', error: err.message });
//     }
// };

// exports.deleteProduct = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await Product.destroy({ where: { id } });
//         res.json({ message: 'Product deleted' });
//     } catch (err) {
//         console.error('Delete product error:', err);
//         res.status(500).json({ message: 'Failed to delete product', error: err.message });
//     }
// };

// exports.getProductById = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const product = await Product.findByPk(id, { include: Category })
//         res.json(product)
//     } catch (err) {
//         console.error("Error Occured", err)
//         res.status(500).json({ message: "Failed to fetch product", err })
//     }
// }



// controllers/productController.js
const { Product, Category } = require('../models');

// ======================================
// Create Product  (Company Scoped)
// ======================================
exports.createProduct = async (req, res) => {
    try {
        const { name, sku, categoryId, purchasePrice, salePrice, gstPercent, stock, minStockLevel, unit } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Product name is required" });
        }

        const product = await Product.create({
            name,
            sku,
            categoryId,
            purchasePrice,
            salePrice,
            gstPercent,
            stock,
            minStockLevel,
            unit,
            companyId: req.companyId  // ⭐ company isolation
        });

        res.status(201).json(product);

    } catch (err) {
        console.error("Create product error:", err);
        res.status(500).json({ message: "Failed to create product", error: err.message });
    }
};

// ======================================
// Get All Products (Company Scoped)
// ======================================
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            where: { companyId: req.companyId },   // ⭐ Only products of this company
            include: Category
        });

        res.json(products);

    } catch (err) {
        console.error("Get products error:", err);
        res.status(500).json({ message: "Failed to fetch products", error: err.message });
    }
};

// ======================================
// Get Product by ID (Company Scoped)
// ======================================
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findOne({
            where: {
                id: req.params.id,
                companyId: req.companyId  // ⭐ Prevent cross-company leak
            },
            include: Category
        });

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);

    } catch (err) {
        console.error("Get product error:", err);
        res.status(500).json({ message: "Failed to fetch product", error: err.message });
    }
};

// ======================================
// Update Product (Company Scoped)
// ======================================
exports.updateProduct = async (req, res) => {
    try {
        const id = req.params.id;

        // Check ownership
        const exists = await Product.findOne({
            where: { id, companyId: req.companyId }
        });

        if (!exists) {
            return res.status(404).json({ message: "Product not found" });
        }

        await Product.update(req.body, {
            where: { id, companyId: req.companyId }
        });

        const updated = await Product.findByPk(id);
        res.json(updated);

    } catch (err) {
        console.error("Update product error:", err);
        res.status(500).json({ message: "Failed to update product", error: err.message });
    }
};

// ======================================
// Delete Product (Company Scoped)
// ======================================
exports.deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;

        const deleted = await Product.destroy({
            where: { id, companyId: req.companyId }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });

    } catch (err) {
        console.error("Delete product error:", err);
        res.status(500).json({ message: "Failed to delete product", error: err.message });
    }
};
