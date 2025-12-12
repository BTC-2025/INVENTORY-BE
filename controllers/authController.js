// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// // const User  = require("../models");
// // const User = require("../models/User")
// const { User } = require("../models")

// const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// // SIGNUP
// exports.signup = async (req, res) => {
//     try {
//         const { name, email, password, role } = req.body;

//         const existing = await User.findOne({ where: { email } });
//         if (existing) return res.status(400).json({ message: "Email already exists" });

//         const hashed = await bcrypt.hash(password, 10);

//         const user = await User.create({
//             name,
//             email,
//             password: hashed,
//             role: role || 'sales'
//         });

//         // Generate token so user is logged in after signup
//         const token = jwt.sign(
//             {
//                 id: user.id,
//                 role: user.role,
//                 name: user.name
//             },
//             JWT_SECRET,
//             { expiresIn: "7d" }
//         );

//         res.status(201).json({ message: "User created", token });
//     } catch (err) {
//         console.error("Signup error:", err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // LOGIN
// exports.login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         const user = await User.findOne({ where: { email } });
//         if (!user) return res.status(404).json({ message: "Invalid credentials" });

//         const match = await bcrypt.compare(password, user.password);
//         if (!match) return res.status(400).json({ message: "Invalid credentials" });

//         // Create JWT
//         const token = jwt.sign(
//             {
//                 id: user.id,
//                 role: user.role,
//                 name: user.name
//             },
//             JWT_SECRET,
//             { expiresIn: "7d" }
//         );

//         res.json({ message: "Login successful", token });
//     } catch (err) {
//         console.error("Login error:", err);
//         res.status(500).json({ error: err.message });
//     }
// };



const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, Company, PasswordResetOTP } = require("../models");
const { sendEmail } = require("../utils/mailer")

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// ===============================
// USER SIGNUP (Admin creates users)
// ===============================
exports.signup = async (req, res) => {
    try {
        const { name, email, password, role, companyId } = req.body;

        // ✔ Validate companyId
        if (!companyId) {
            return res.status(400).json({ message: "companyId is required" });
        }

        // ✔ Company must exist
        const company = await Company.findByPk(companyId);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }

        // ✔ Check if email already used
        const existing = await User.findOne({ where: { email } });
        if (existing) return res.status(400).json({ message: "Email already exists" });

        // ✔ Hash password
        const hashed = await bcrypt.hash(password, 10);

        // ✔ Create user with companyId
        const user = await User.create({
            name,
            email,
            password: hashed,
            role: role || 'sales',
            companyId
        });

        // ✔ Create JWT token with companyId
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
                name: user.name,
                companyId: user.companyId
            },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            message: "User created successfully",
            user,
            token
        });

    } catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({ error: err.message });
    }
};

// ===============================
// USER LOGIN
// ===============================
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // ✔ Find user by email
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(404).json({ message: "Invalid credentials" });

        // ✔ Compare password
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: "Invalid credentials" });

        // ✔ Generate JWT token INCLUDING companyId
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
                name: user.name,
                companyId: user.companyId
            },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            user
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: err.message });
    }
};



exports.sendOTP = async (req, res) => {
    try {
        const { userId } = req.body;

        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP

        await PasswordResetOTP.create({
            userId,
            otp,
            expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 min expiry
        });

        await sendEmail(user.email, "Your OTP Code", `Your OTP is ${otp}. It expires in 10 minutes.`);

        res.json({ message: "OTP sent successfully to email" });

    } catch (err) {
        console.error("Send OTP error:", err);
        res.status(500).json({ message: "Failed to send OTP", error: err.message });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { userId, otp } = req.body;

        const record = await PasswordResetOTP.findOne({
            where: { userId, otp, verified: false }
        });

        if (!record) return res.status(400).json({ message: "Invalid OTP" });

        if (new Date() > new Date(record.expiresAt)) {
            return res.status(400).json({ message: "OTP expired" });
        }

        record.verified = true;
        await record.save();

        res.json({ message: "OTP verified successfully" });

    } catch (err) {
        console.error("Verify OTP error:", err);
        res.status(500).json({ message: "Failed to verify OTP" });
    }
};



// exports.adminChangePassword = async (req, res) => {
//     try {
//         const adminId = req.user.id;
//         const { password } = req.body; // <-- FIXED

//         if (!password) {
//             return res.status(400).json({ message: "Password is required" });
//         }

//         const hashed = await bcrypt.hash(password, 10);

//         await User.update(
//             { password: hashed },
//             { where: { id: adminId } }
//         );

//         res.json({ message: "Password updated successfully" });

//     } catch (err) {
//         console.error("Admin change password error:", err);
//         res.status(500).json({ message: "Failed to change password" });
//     }
// };

exports.adminChangePassword = async (req, res) => {
    try {
        const adminId = req.user.id;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ message: "Password is required" });
        }

        // Fetch the admin
        const admin = await User.findByPk(adminId);
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        // Hash new password
        admin.password = await bcrypt.hash(password, 10);

        // Save updated password (hooks also run)
        await admin.save();

        res.json({ message: "Password updated successfully" });

    } catch (err) {
        console.error("Admin change password error:", err);
        res.status(500).json({ message: "Failed to change password" });
    }
};


// exports.adminResetUserPassword = async (req, res) => {
//     try {
//         const admin = await User.findByPk(req.user.id);

//         if (admin.role !== "admin") {
//             return res.status(403).json({ message: "Only admin can reset user passwords" });
//         }

//         const { userId, otp, newPassword } = req.body;

//         const otpRecord = await PasswordResetOTP.findOne({
//             where: { userId, otp, verified: true }
//         });

//         if (!otpRecord) {
//             return res.status(400).json({ message: "OTP verification required" });
//         }

//         const hashed = await bcrypt.hash(newPassword, 10);

//         await User.update({ password: hashed }, { where: { id: userId } });

//         res.json({ message: "User password reset successful" });

//     } catch (err) {
//         console.error("Reset user password error:", err);
//         res.status(500).json({ message: "Failed to reset password" });
//     }
// };




exports.adminResetUserPassword = async (req, res) => {
    try {
        const admin = await User.findByPk(req.user.id);

        if (admin.role !== "admin") {
            return res.status(403).json({ message: "Only admin can reset user passwords" });
        }

        const { userId, newPassword } = req.body;

        // Validate OTP
        // const otpRecord = await PasswordResetOTP.findOne({
        //     where: { userId, otp, verified: true }
        // });

        // if (!otpRecord) {
        //     return res.status(400).json({ message: "OTP verification required" });
        // }

        // Find user
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Hash password and save
        const hashed = await bcrypt.hash(newPassword, 10);
        user.password = hashed;

        await user.save();   // ⭐ IMPORTANT — ensures password actually updates

        res.json({ message: "User password reset successful" });

    } catch (err) {
        console.error("Reset user password error:", err);
        res.status(500).json({ message: "Failed to reset password" });
    }
};
