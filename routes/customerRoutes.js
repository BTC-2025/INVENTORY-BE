// // routes/customerRoutes.js
// const express = require('express');
// const router = express.Router();
// const customerController = require('../controllers/customerController');

// router.post('/add', customerController.createCustomer);
// router.get('/all', customerController.getCustomers);
// router.get('/get/:id', customerController.getCustomerById);
// router.put('/update/:id', customerController.updateCustomer);
// router.delete('/delete/:id', customerController.deleteCustomer);

// module.exports = router;


const express = require('express');
const router = express.Router();

const customerController = require('../controllers/customerController');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');

// 🔐 All customer routes require authentication + company context
router.use(authRequired, attachCompany);

// ➕ CREATE CUSTOMER (admin, manager, sales)
router.post(
    '/add',
    allowRoles("admin", "manager", "sales"),
    customerController.createCustomer
);

// 📄 GET ALL CUSTOMERS
router.get(
    '/all',
    customerController.getCustomers
);

// 🔍 GET CUSTOMER BY ID
router.get(
    '/get/:id',
    customerController.getCustomerById
);

// ✏ UPDATE CUSTOMER (admin + manager only)
router.put(
    '/update/:id',
    allowRoles("admin", "manager"),
    customerController.updateCustomer
);

// ❌ DELETE CUSTOMER (admin only)
router.delete(
    '/delete/:id',
    allowRoles("admin"),
    customerController.deleteCustomer
);

module.exports = router;
