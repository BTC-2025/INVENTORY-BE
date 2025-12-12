// // routes/purchaseRoutes.js
// const express = require('express');
// const router = express.Router();
// const purchaseController = require('../controllers/purchaseController');

// router.post('/create', purchaseController.createPurchase);
// router.get('/all', purchaseController.getAllPurchases);
// router.get('/get/:id', purchaseController.getPurchaseById);
// router.put('/update/:id', purchaseController.updatePurchase)
// router.delete('/delete/:id', purchaseController.deletePurchase)
// router.get('/invoice/bill/:id', purchaseController.getPurchaseInvoiceHtml);
// router.get('/invoice/pdf/:id', purchaseController.getPurchaseInvoicePdf);




// router.get('/supplier/:supplierId', purchaseController.getPurchasesBySupplier);
// router.get('/date-range/search', purchaseController.getPurchasesByDateRange);
// router.get('/month/:year/:month', purchaseController.getPurchasesByMonth);
// router.get('/year/:year', purchaseController.getPurchasesByYear);
// router.get('/summary/overall', purchaseController.getPurchaseSummary);



// router.get('/product/:productId', purchaseController.getPurchasesByProduct);
// router.get('/product/:productId/supplier-history', purchaseController.getSupplierWisePurchaseHistory);


// module.exports = router;





const express = require('express');
const router = express.Router();

const purchaseController = require('../controllers/purchaseController');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');

// All purchase routes must be authenticated + company scoped
router.use(authRequired, attachCompany);

// ===============================
// CREATE PURCHASE (Admin, Manager, Inventory)
// ===============================
router.post(
    '/create',
    allowRoles("admin", "manager", "inventory"),
    purchaseController.createPurchase
);

// ===============================
// GET ALL PURCHASES
// ===============================
router.get(
    '/all',
    purchaseController.getAllPurchases
);

// ===============================
// GET PURCHASE BY ID
// ===============================
router.get(
    '/get/:id',
    purchaseController.getPurchaseById
);

// ===============================
// UPDATE PURCHASE (Admin + Manager only)
// ===============================
router.put(
    '/update/:id',
    allowRoles("admin", "manager"),
    purchaseController.updatePurchase
);

// ===============================
// DELETE PURCHASE (Admin only)
// ===============================
router.delete(
    '/delete/:id',
    allowRoles("admin"),
    purchaseController.deletePurchase
);

// ===============================
// INVOICE ROUTES
// ===============================
router.get(
    '/invoice/bill/:id',
    purchaseController.getPurchaseInvoiceHtml
);

router.get(
    '/invoice/pdf/:id',
    purchaseController.getPurchaseInvoicePdf
);

// ===============================
// SUPPLIER-WISE PURCHASES
// ===============================
router.get(
    '/supplier/:supplierId',
    purchaseController.getPurchasesBySupplier
);

// ===============================
// FILTER: DATE RANGE
// ===============================
router.get(
    '/date-range/search',
    purchaseController.getPurchasesByDateRange
);

// ===============================
// FILTER: MONTH
// ===============================
router.get(
    '/month/:year/:month',
    purchaseController.getPurchasesByMonth
);

// ===============================
// FILTER: YEAR
// ===============================
router.get(
    '/year/:year',
    purchaseController.getPurchasesByYear
);

// ===============================
// SUMMARY
// ===============================
router.get(
    '/summary/overall',
    purchaseController.getPurchaseSummary
);

// ===============================
// PRODUCT WISE PURCHASE HISTORY
// ===============================
router.get(
    '/product/:productId',
    purchaseController.getPurchasesByProduct
);

// ===============================
// PRODUCT ↔ SUPPLIER PURCHASE HISTORY
// ===============================
router.get(
    '/product/:productId/supplier-history',
    purchaseController.getSupplierWisePurchaseHistory
);

module.exports = router;
