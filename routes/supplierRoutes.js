// // routes/supplierRoutes.js
// const express = require('express');
// const router = express.Router();
// const supplierController = require('../controllers/supplierController');

// router.post('/add', supplierController.createSupplier);
// router.get('/all', supplierController.getSuppliers);
// router.get('/get/:id', supplierController.getSupplierById);
// router.put('/update/:id', supplierController.updateSupplier);
// router.delete('/delete/:id', supplierController.deleteSupplier);

// module.exports = router;


const express = require('express');
const router = express.Router();

const supplierController = require('../controllers/supplierController');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');

// All supplier routes must be authenticated + company scoped
router.use(authRequired, attachCompany);

// CREATE SUPPLIER (Admin + Manager)
router.post(
    '/add',
    allowRoles("admin", "manager"),
    supplierController.createSupplier
);

// GET ALL SUPPLIERS
router.get(
    '/all',
    supplierController.getSuppliers
);

// GET SUPPLIER BY ID
router.get(
    '/get/:id',
    supplierController.getSupplierById
);

// UPDATE SUPPLIER (Admin + Manager)
router.put(
    '/update/:id',
    allowRoles("admin", "manager"),
    supplierController.updateSupplier
);

// DELETE SUPPLIER (Admin only)
router.delete(
    '/delete/:id',
    allowRoles("admin"),
    supplierController.deleteSupplier
);

module.exports = router;
