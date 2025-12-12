const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// exports.authRequired = (req, res, next) => {
//     try {
//         const token = req.headers.authorization?.split(" ")[1];

//         if (!token) return res.status(401).json({ message: "No token provided" });

//         const decoded = jwt.verify(token, JWT_SECRET);
//         req.user = decoded;

//         next();
//     } catch (err) {
//         return res.status(401).json({ message: "Invalid token" });
//     }
// };


exports.authRequired = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded; // contains id, role, companyId

        next();
    } catch (err) {
        console.error("Auth error:", err);
        return res.status(401).json({ message: "Invalid token" });
    }
};



exports.allowRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access denied" });
        }
        next();
    };
};
