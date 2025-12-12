// // controllers/customerController.js
// const { Customer } = require('../models');

// exports.createCustomer = async (req, res) => {
//     try {
//         const customer = await Customer.create(req.body);
//         res.status(201).json(customer);
//     } catch (err) {
//         console.error("Create customer error:", err);
//         res.status(500).json({ message: "Failed to create customer", error: err.message });
//     }
// };

// exports.getCustomers = async (req, res) => {
//     try {
//         const customers = await Customer.findAll();
//         res.json(customers);
//     } catch (err) {
//         console.error("Get customers error:", err);
//         res.status(500).json({ message: "Failed to fetch customers", error: err.message });
//     }
// };

// exports.getCustomerById = async (req, res) => {
//     try {
//         const customer = await Customer.findByPk(req.params.id);
//         if (!customer) return res.status(404).json({ message: "Customer not found" });
//         res.json(customer);
//     } catch (err) {
//         console.error("Get customer error:", err);
//         res.status(500).json({ message: "Failed to fetch customer", error: err.message });
//     }
// };

// exports.updateCustomer = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await Customer.update(req.body, { where: { id } });
//         const updated = await Customer.findByPk(id);
//         res.json(updated);
//     } catch (err) {
//         console.error("Update customer error:", err);
//         res.status(500).json({ message: "Failed to update customer", error: err.message });
//     }
// };

// exports.deleteCustomer = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await Customer.destroy({ where: { id } });
//         res.json({ message: "Customer deleted" });
//     } catch (err) {
//         console.error("Delete customer error:", err);
//         res.status(500).json({ message: "Failed to delete customer", error: err.message });
//     }
// };



// controllers/customerController.js
const { Customer } = require('../models');

// ===============================
// Create Customer (Company Scoped)
// ===============================
exports.createCustomer = async (req, res) => {
    try {
        const { name, phone, email, address, gstNumber } = req.body;

        if (!name) {
            return res.status(400).json({ message: "Customer name is required" });
        }

        const customer = await Customer.create({
            name,
            phone,
            email,
            address,
            gstNumber,
            companyId: req.companyId  // ⭐ important
        });

        res.status(201).json(customer);

    } catch (err) {
        console.error("Create customer error:", err);
        res.status(500).json({ message: "Failed to create customer", error: err.message });
    }
};

// ===============================
// Get All Customers (Company Scoped)
// ===============================
exports.getCustomers = async (req, res) => {
    try {
        const customers = await Customer.findAll({
            where: { companyId: req.companyId }
        });

        res.json(customers);
    } catch (err) {
        console.error("Get customers error:", err);
        res.status(500).json({ message: "Failed to fetch customers", error: err.message });
    }
};

// ===============================
// Get Customer By ID (Company Scoped)
// ===============================
exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findOne({
            where: {
                id: req.params.id,
                companyId: req.companyId
            }
        });

        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json(customer);

    } catch (err) {
        console.error("Get customer error:", err);
        res.status(500).json({ message: "Failed to fetch customer", error: err.message });
    }
};

// ===============================
// Update Customer (Company Scoped)
// ===============================
exports.updateCustomer = async (req, res) => {
    try {
        const id = req.params.id;

        // Check if customer belongs to the company
        const exists = await Customer.findOne({
            where: { id, companyId: req.companyId }
        });

        if (!exists) {
            return res.status(404).json({ message: "Customer not found" });
        }

        await Customer.update(req.body, {
            where: { id, companyId: req.companyId }
        });

        const updated = await Customer.findByPk(id);

        res.json(updated);

    } catch (err) {
        console.error("Update customer error:", err);
        res.status(500).json({ message: "Failed to update customer", error: err.message });
    }
};

// ===============================
// Delete Customer (Company Scoped)
// ===============================
exports.deleteCustomer = async (req, res) => {
    try {
        const id = req.params.id;

        const deleted = await Customer.destroy({
            where: { id, companyId: req.companyId }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.json({ message: "Customer deleted" });

    } catch (err) {
        console.error("Delete customer error:", err);
        res.status(500).json({ message: "Failed to delete customer", error: err.message });
    }
};
