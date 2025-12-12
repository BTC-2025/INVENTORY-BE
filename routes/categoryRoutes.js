// // routes/categoryRoutes.js
// const express = require('express');
// const router = express.Router();
// const categoryController = require('../controllers/categoryController');

// // CRUD Routes
// router.post('/add', categoryController.createCategory);
// router.get('/all', categoryController.getCategories);
// router.get('/get/:id', categoryController.getCategoryById);
// router.put('/update/:id', categoryController.updateCategory);
// router.delete('/delete/:id', categoryController.deleteCategory);

// module.exports = router;

const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const { authRequired } = require('../middleware/authMiddleware');
const { attachCompany } = require('../middleware/companyMiddleware');
const { allowRoles } = require('../middleware/authMiddleware');

// 🔐 All category operations must be authenticated and company-scoped
router.use(authRequired, attachCompany);

// CREATE category (Admin + Manager only)
router.post(
    '/add',
    allowRoles("admin", "manager"),
    categoryController.createCategory
);

// GET all categories (any authenticated user)
router.get(
    '/all',
    categoryController.getCategories
);

// GET category by ID
router.get(
    '/get/:id',
    categoryController.getCategoryById
);

// UPDATE category (Admin + Manager only)
router.put(
    '/update/:id',
    allowRoles("admin", "manager"),
    categoryController.updateCategory
);

// DELETE category (Admin only)
router.delete(
    '/delete/:id',
    allowRoles("admin"),
    categoryController.deleteCategory
);

module.exports = router;
