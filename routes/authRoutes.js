// const router = require("express").Router();
// const authController = require("../controllers/authController");

// router.post("/signup", authController.signup);
// router.post("/login", authController.login);

// module.exports = router;


const router = require("express").Router();
const authController = require("../controllers/authController");
const { authRequired, allowRoles } = require("../middleware/authMiddleware");
const { attachCompany } = require("../middleware/companyMiddleware");

// Signup requires companyId
router.post("/signup/:companyId", authRequired, attachCompany, authController.signup);

// Login returns companyId inside JWT
router.post("/login", authController.login);


router.post("/send-otp", authRequired, allowRoles("admin"), authController.sendOTP);
router.post("/verify-otp", authController.verifyOTP);

router.post("/admin/change-password", authRequired, allowRoles("admin"), authController.adminChangePassword);

router.post("/admin/reset-user-password", authRequired, allowRoles("admin"), authController.adminResetUserPassword);


module.exports = router;
