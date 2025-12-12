// // controllers/supplierController.js
// const { Supplier } = require('../models');

// exports.createSupplier = async (req, res) => {
//     try {
//         const supplier = await Supplier.create(req.body);
//         res.status(201).json(supplier);
//     } catch (err) {
//         console.error("Create supplier error:", err);
//         res.status(500).json({ message: "Failed to create supplier", error: err.message });
//     }
// };

// exports.getSuppliers = async (req, res) => {
//     try {
//         const suppliers = await Supplier.findAll();
//         res.json(suppliers);
//     } catch (err) {
//         console.error("Get suppliers error:", err);
//         res.status(500).json({ message: "Failed to fetch suppliers", error: err.message });
//     }
// };

// exports.getSupplierById = async (req, res) => {
//     try {
//         const supplier = await Supplier.findByPk(req.params.id);
//         if (!supplier) return res.status(404).json({ message: "Supplier not found" });
//         res.json(supplier);
//     } catch (err) {
//         console.error("Get supplier error:", err);
//         res.status(500).json({ message: "Failed to fetch supplier", error: err.message });
//     }
// };

// exports.updateSupplier = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await Supplier.update(req.body, { where: { id } });
//         const updated = await Supplier.findByPk(id);
//         res.json(updated);
//     } catch (err) {
//         console.error("Update supplier error:", err);
//         res.status(500).json({ message: "Failed to update supplier", error: err.message });
//     }
// };

// exports.deleteSupplier = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await Supplier.destroy({ where: { id } });
//         res.json({ message: "Supplier deleted" });
//     } catch (err) {
//         console.error("Delete supplier error:", err);
//         res.status(500).json({ message: "Failed to delete supplier", error: err.message });
//     }
// };



// controllers/supplierController.js
const { Supplier } = require('../models');

// ======================================================
// CREATE SUPPLIER (Company Scoped)
// ======================================================
exports.createSupplier = async (req, res) => {
    try {
        const companyId = req.companyId;

        const supplier = await Supplier.create({
            ...req.body,
            companyId
        });

        res.status(201).json(supplier);
    } catch (err) {
        console.error("Create supplier error:", err);
        res.status(500).json({ message: "Failed to create supplier", error: err.message });
    }
};

// ======================================================
// GET ALL SUPPLIERS (Company Scoped)
// ======================================================
exports.getSuppliers = async (req, res) => {
    try {
        const companyId = req.companyId;

        const suppliers = await Supplier.findAll({
            where: { companyId }
        });

        res.json(suppliers);
    } catch (err) {
        console.error("Get suppliers error:", err);
        res.status(500).json({ message: "Failed to fetch suppliers", error: err.message });
    }
};

// ======================================================
// GET SUPPLIER BY ID (Company Scoped)
// ======================================================
exports.getSupplierById = async (req, res) => {
    try {
        const companyId = req.companyId;
        const supplierId = req.params.id;

        const supplier = await Supplier.findOne({
            where: { id: supplierId, companyId }
        });

        if (!supplier) {
            return res.status(404).json({ message: "Supplier not found for this company" });
        }

        res.json(supplier);
    } catch (err) {
        console.error("Get supplier error:", err);
        res.status(500).json({ message: "Failed to fetch supplier", error: err.message });
    }
};

// ======================================================
// UPDATE SUPPLIER (Company Scoped)
// ======================================================
exports.updateSupplier = async (req, res) => {
    try {
        const companyId = req.companyId;
        const supplierId = req.params.id;

        const supplier = await Supplier.findOne({
            where: { id: supplierId, companyId }
        });

        if (!supplier) {
            return res.status(404).json({ message: "Supplier not found for this company" });
        }

        await supplier.update(req.body);

        res.json(supplier);
    } catch (err) {
        console.error("Update supplier error:", err);
        res.status(500).json({ message: "Failed to update supplier", error: err.message });
    }
};

// ======================================================
// DELETE SUPPLIER (Company Scoped)
// ======================================================
exports.deleteSupplier = async (req, res) => {
    try {
        const companyId = req.companyId;
        const supplierId = req.params.id;

        const supplier = await Supplier.findOne({
            where: { id: supplierId, companyId }
        });

        if (!supplier) {
            return res.status(404).json({ message: "Supplier not found for this company" });
        }

        await supplier.destroy();

        res.json({ message: "Supplier deleted successfully" });
    } catch (err) {
        console.error("Delete supplier error:", err);
        res.status(500).json({ message: "Failed to delete supplier", error: err.message });
    }
};
