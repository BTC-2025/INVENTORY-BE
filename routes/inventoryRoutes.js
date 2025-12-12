// // routes/inventoryRoutes.js
// const express = require('express');
// const router = express.Router();
// const inventoryController = require('../controllers/inventoryController');

// router.get('/low-stock', inventoryController.getLowStockProducts);
// router.get('/summary', inventoryController.getStockSummary);

// module.exports = router;





const express = require('express');
const router = express.Router();

const inventoryController = require('../controllers/inventoryController');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');

// All inventory routes must be authenticated + company-scoped
router.use(authRequired, attachCompany);

// Get low stock (Inventory, Manager, Admin)
router.get(
    '/low-stock',
    allowRoles("admin", "manager", "inventory"),
    inventoryController.getLowStockProducts
);

// Get stock summary (Inventory, Manager, Admin, Accountant)
router.get(
    '/summary',
    allowRoles("admin", "manager", "inventory", "accountant"),
    inventoryController.getStockSummary
);

module.exports = router;
