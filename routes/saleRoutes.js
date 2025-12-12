// // routes/saleRoutes.js
// const express = require('express');
// const router = express.Router();
// const saleController = require('../controllers/saleController');

// router.post('/create', saleController.createSale);
// router.get('/get/:id', saleController.getSaleById);
// // router.get('/invoice/:id', saleController.getSaleInvoiceHtml);
// router.get('/invoice/pdf/:id', saleController.getSaleInvoicePdf)

// router.get('/all', saleController.getAllSales);
// router.get('/customer/:customerId', saleController.getSalesByCustomer);
// router.get('/date-range/search', saleController.getSalesByDateRange);
// router.get('/month/:year/:month', saleController.getSalesByMonth);
// router.get('/year/:year', saleController.getSalesByYear);
// router.get('/product/:productId', saleController.getSalesByProduct);
// router.get('/summary/overall', saleController.getSalesSummary);

// router.put('/update/:id', saleController.updateSale);
// router.delete('/delete/:id', saleController.deleteSale);


// module.exports = router;






const express = require('express');
const router = express.Router();

const saleController = require('../controllers/saleController');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');

// All sale routes must be authenticated + company scoped
router.use(authRequired, attachCompany);

// ===============================
// CREATE SALE (Admin, Manager, Sales)
// ===============================
router.post(
    '/create',
    allowRoles("admin", "manager", "sales"),
    saleController.createSale
);

// ===============================
// GET SALE BY ID
// ===============================
router.get(
    '/get/:id',
    saleController.getSaleById
);

// ===============================
// GET SALE INVOICE (PDF)
// ===============================
router.get(
    '/invoice/pdf/:id',
    saleController.getSaleInvoicePdf
);

// ===============================
// GET ALL SALES
// ===============================
router.get(
    '/all',
    saleController.getAllSales
);

// ===============================
// GET SALES BY CUSTOMER
// ===============================
router.get(
    '/customer/:customerId',
    saleController.getSalesByCustomer
);

// ===============================
// FILTER: DATE RANGE
// ===============================
router.get(
    '/date-range/search',
    saleController.getSalesByDateRange
);

// ===============================
// FILTER: MONTH
// ===============================
router.get(
    '/month/:year/:month',
    saleController.getSalesByMonth
);

// ===============================
// FILTER: YEAR
// ===============================
router.get(
    '/year/:year',
    saleController.getSalesByYear
);

// ===============================
// PRODUCT WISE SALE HISTORY
// ===============================
router.get(
    '/product/:productId',
    saleController.getSalesByProduct
);

// ===============================
// SUMMARY
// ===============================
router.get(
    '/summary/overall',
    saleController.getSalesSummary
);

// ===============================
// UPDATE SALE (Admin, Manager, Sales)
// ===============================
router.put(
    '/update/:id',
    allowRoles("admin", "manager", "sales"),
    saleController.updateSale
);

// ===============================
// DELETE SALE (Admin only)
// ===============================
router.delete(
    '/delete/:id',
    allowRoles("admin"),
    saleController.deleteSale
);

module.exports = router;
