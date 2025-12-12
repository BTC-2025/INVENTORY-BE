// // routes/productRoutes.js
// const express = require('express');
// const router = express.Router();
// const productController = require('../controllers/productController');

// router.post('/create', productController.createProduct);
// router.get('/all', productController.getProducts);
// router.get('/get/:id', productController.getProductById)
// router.put('/update/:id', productController.updateProduct);
// router.delete('/delete/:id', productController.deleteProduct);

// module.exports = router;



const express = require('express');
const router = express.Router();

const productController = require('../controllers/productController');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');

// All product routes must be authenticated & company scoped
router.use(authRequired, attachCompany);

// CREATE PRODUCT (Admin, Manager, Inventory)
router.post(
    '/create',
    allowRoles("admin", "manager", "inventory"),
    productController.createProduct
);

// GET ALL PRODUCTS (Anyone authenticated)
router.get(
    '/all',
    productController.getProducts
);

// GET A SINGLE PRODUCT (Anyone authenticated)
router.get(
    '/get/:id',
    productController.getProductById
);

// UPDATE PRODUCT (Admin, Manager, Inventory)
router.put(
    '/update/:id',
    allowRoles("admin", "manager", "inventory"),
    productController.updateProduct
);

// DELETE PRODUCT (Admin only)
router.delete(
    '/delete/:id',
    allowRoles("admin"),
    productController.deleteProduct
);

module.exports = router;
