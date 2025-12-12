// // controllers/categoryController.js
// const { Category } = require('../models');

// // Create Category
// exports.createCategory = async (req, res) => {
//     try {
//         const { name, description } = req.body;

//         if (!name) {
//             return res.status(400).json({ message: "Category name is required" });
//         }

//         const category = await Category.create({ name, description });

//         res.status(201).json(category);
//     } catch (err) {
//         console.error("Create category error:", err);
//         res.status(500).json({ message: "Failed to create category", error: err.message });
//     }
// };

// // Get All Categories
// exports.getCategories = async (req, res) => {
//     try {
//         const categories = await Category.findAll();
//         res.json(categories);
//     } catch (err) {
//         console.error("Get categories error:", err);
//         res.status(500).json({ message: "Failed to fetch categories", error: err.message });
//     }
// };

// // Get Category By ID
// exports.getCategoryById = async (req, res) => {
//     try {
//         const category = await Category.findByPk(req.params.id);
//         if (!category) return res.status(404).json({ message: "Category not found" });

//         res.json(category);
//     } catch (err) {
//         console.error("Get category error:", err);
//         res.status(500).json({ message: "Failed to fetch category", error: err.message });
//     }
// };

// // Update Category
// exports.updateCategory = async (req, res) => {
//     try {
//         const { id } = req.params;

//         await Category.update(req.body, { where: { id } });
//         const updated = await Category.findByPk(id);

//         if (!updated) return res.status(404).json({ message: "Category not found" });

//         res.json(updated);
//     } catch (err) {
//         console.error("Update category error:", err);
//         res.status(500).json({ message: "Failed to update category", error: err.message });
//     }
// };

// // Delete Category
// exports.deleteCategory = async (req, res) => {
//     try {
//         const { id } = req.params;

//         const deleted = await Category.destroy({ where: { id } });

//         if (!deleted) return res.status(404).json({ message: "Category not found" });

//         res.json({ message: "Category deleted successfully" });
//     } catch (err) {
//         console.error("Delete category error:", err);
//         res.status(500).json({ message: "Failed to delete category", error: err.message });
//     }
// };


// controllers/categoryController.js
const { Category } = require('../models');

// ============================
// Create Category
// ============================
exports.createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Category name is required" });
        }

        // ⭐ Add companyId from middleware
        const category = await Category.create({
            name,
            description,
            companyId: req.companyId
        });

        res.status(201).json(category);
    } catch (err) {
        console.error("Create category error:", err);
        res.status(500).json({ message: "Failed to create category", error: err.message });
    }
};

// ============================
// Get All Categories (Company Scoped)
// ============================
exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll({
            where: { companyId: req.companyId }
        });

        res.json(categories);
    } catch (err) {
        console.error("Get categories error:", err);
        res.status(500).json({ message: "Failed to fetch categories", error: err.message });
    }
};

// ============================
// Get Category By ID (Company Scoped)
// ============================
exports.getCategoryById = async (req, res) => {
    try {
        const category = await Category.findOne({
            where: {
                id: req.params.id,
                companyId: req.companyId
            }
        });

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.json(category);
    } catch (err) {
        console.error("Get category error:", err);
        res.status(500).json({ message: "Failed to fetch category", error: err.message });
    }
};

// ============================
// Update Category (Company Scoped)
// ============================
exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;

        // Check category belongs to logged-in company
        const exists = await Category.findOne({
            where: { id, companyId: req.companyId }
        });

        if (!exists) {
            return res.status(404).json({ message: "Category not found" });
        }

        await Category.update(req.body, {
            where: { id, companyId: req.companyId }
        });

        const updated = await Category.findByPk(id);
        res.json(updated);

    } catch (err) {
        console.error("Update category error:", err);
        res.status(500).json({ message: "Failed to update category", error: err.message });
    }
};

// ============================
// Delete Category (Company Scoped)
// ============================
exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await Category.destroy({
            where: { id, companyId: req.companyId }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.json({ message: "Category deleted successfully" });

    } catch (err) {
        console.error("Delete category error:", err);
        res.status(500).json({ message: "Failed to delete category", error: err.message });
    }
};
