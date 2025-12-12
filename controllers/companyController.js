const { Company, User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

/**
 * STEP 1 → Create FIRST Company
 */
// exports.createFirstCompany = async (req, res) => {
//     try {
//         // Prevent creating multiple companies in first-time setup
//         const existing = await Company.findOne();

//         if (existing) {
//             return res.status(400).json({
//                 message: "A company already exists. This route is only for the first setup."
//             });
//         }

//         const company = await Company.create(req.body);

//         res.status(201).json({
//             message: "Company created successfully",
//             company
//         });
//     } catch (err) {
//         console.error("Create company error:", err);
//         res.status(500).json({ message: "Failed to create company", error: err.message });
//     }
// };


// CREATE COMPANY (Superadmin Only)
exports.createCompany = async (req, res) => {
    try {
        const { name, gstNumber, email, phone, address } = req.body;

        if (!name || !gstNumber || !email) {
            return res.status(400).json({ message: "name, gstNumber, email are required" });
        }

        // Check GST exists
        const gstExists = await Company.findOne({ where: { gstNumber } });
        if (gstExists) {
            return res.status(400).json({ message: "GST number already exists" });
        }

        // Check Email exists
        const emailExists = await Company.findOne({ where: { email } });
        if (emailExists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Create company
        const company = await Company.create({
            name,
            gstNumber,
            email,
            phone,
            address
        });

        res.status(201).json({
            message: "Company created successfully",
            company
        });

    } catch (err) {
        console.error("Create company error:", err);
        res.status(500).json({ message: "Failed to create company", error: err.message });
    }
};


/**
 * STEP 2 → Create FIRST Admin User for the Company
 */
exports.createFirstAdmin = async (req, res) => {
    try {
        const { name, email, password, companyId } = req.body;

        if (!companyId) {
            return res.status(400).json({ message: "companyId is required" });
        }

        const company = await Company.findByPk(companyId);
        if (!company) return res.status(404).json({ message: "Company not found" });

        // Check if admin already exists
        const existingAdmin = await User.findOne({
            where: { companyId, role: "admin" }
        });

        if (existingAdmin) {
            return res.status(400).json({
                message: "Admin already exists for this company"
            });
        }

        // Create admin
        const hashed = await bcrypt.hash(password, 10);

        const admin = await User.create({
            name,
            email,
            password: hashed,
            role: "admin",
            companyId
        });

        // Create token
        const token = jwt.sign(
            {
                id: admin.id,
                role: admin.role,
                companyId: admin.companyId,
                name: admin.name
            },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            message: "Admin account created",
            admin,
            token
        });

    } catch (err) {
        console.error("Create admin error:", err);
        res.status(500).json({ message: "Failed to create admin", error: err.message });
    }
};
