// // server.js
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const { sequelize } = require('./models');

// const productRoutes = require('./routes/productRoutes');
// const purchaseRoutes = require('./routes/purchaseRoutes');
// const saleRoutes = require('./routes/saleRoutes');
// const inventoryRoutes = require('./routes/inventoryRoutes');
// const supplierRoutes = require('./routes/supplierRoutes');
// const customerRoutes = require('./routes/customerRoutes');
// const categoryRoutes = require('./routes/categoryRoutes');
// const authRoutes = require('./routes/authRoutes')

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use('/api/auth', authRoutes)

// app.use('/api/categories', categoryRoutes)
// app.use('/api/products', productRoutes);
// app.use('/api/purchases', purchaseRoutes);
// app.use('/api/sales', saleRoutes);
// app.use('/api/inventory', inventoryRoutes);

// app.use('/api/suppliers', supplierRoutes);
// app.use('/api/customers', customerRoutes);

// const PORT = process.env.PORT || 4000;

// sequelize
//     .sync() // for dev; in production use migrations
//     .then(() => {
//         console.log('Database synced');
//         app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//     })
//     .catch((err) => {
//         console.error('DB sync error:', err);
//     });


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const productRoutes = require('./routes/productRoutes');
const purchaseRoutes = require('./routes/purchaseRoutes');
const saleRoutes = require('./routes/saleRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const customerRoutes = require('./routes/customerRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const authRoutes = require('./routes/authRoutes');
const companyRoutes = require('./routes/companyRoutes')

const { authRequired } = require('./middleware/authMiddleware');
const { attachCompany } = require('./middleware/companyMiddleware');

const app = express();
app.use(cors());
app.use(express.json());

// =====================
// PUBLIC ROUTES (No Auth)
// =====================
app.use('/api/auth', authRoutes);
app.use('/api/companies', companyRoutes)

// =====================
// PROTECTED ROUTES (Auth + Company Required)
// =====================
app.use('/api/categories', authRequired, attachCompany, categoryRoutes);
app.use('/api/products', authRequired, attachCompany, productRoutes);
app.use('/api/purchases', authRequired, attachCompany, purchaseRoutes);
app.use('/api/sales', authRequired, attachCompany, saleRoutes);
app.use('/api/inventory', authRequired, attachCompany, inventoryRoutes);
app.use('/api/suppliers', authRequired, attachCompany, supplierRoutes);
app.use('/api/customers', authRequired, attachCompany, customerRoutes);


// =====================
// ERROR HANDLING (Optional)
// =====================
app.use((err, req, res, next) => {
    console.error("Server Error:", err);
    res.status(500).json({ error: "Internal server error", detail: err.message });
});

const PORT = process.env.PORT || 4000;

sequelize
    .sync({ alter: false }) // In production -> use migrations
    .then(() => {
        console.log("Database synced");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error("DB sync error:", err);
    });
