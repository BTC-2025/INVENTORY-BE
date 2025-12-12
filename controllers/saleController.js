// // controllers/saleController.js
// const { sequelize, Sale, SaleItem, Product, Customer } = require('../models');
// const { renderSaleInvoiceHTML } = require('../utils/invoiceTemplates');
// const puppeteer = require('puppeteer')

// async function generateBillNo() {
//     // Simple example: you can replace with sequence logic
//     const lastSale = await Sale.findOne({ order: [['id', 'DESC']] });
//     const nextId = lastSale ? lastSale.id + 1 : 1;
//     return 'INV-' + String(nextId).padStart(6, '0');
// }

// exports.createSale = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const {
//             customerId = null,
//             saleDate,
//             paymentMode = 'cash',
//             discountAmount = 0,
//             items
//         } = req.body;

//         if (!items || !Array.isArray(items) || items.length === 0) {
//             return res.status(400).json({ message: 'Sale items are required' });
//         }

//         let subtotal = 0;
//         let totalGst = 0;

//         const itemRows = [];
//         for (const item of items) {
//             const { productId, quantity, salePrice, gstPercent = 0, itemDiscount = 0 } = item;
//             const base = quantity * salePrice;
//             const gstAmount = (base * gstPercent) / 100;
//             const lineTotal = base + gstAmount - itemDiscount;

//             subtotal += base;
//             totalGst += gstAmount;

//             itemRows.push({
//                 productId,
//                 quantity,
//                 salePrice,
//                 gstPercent,
//                 gstAmount,
//                 discountAmount: itemDiscount,
//                 lineTotal
//             });
//         }

//         const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

//         // Check stock first
//         for (const row of itemRows) {
//             const product = await Product.findByPk(row.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             if (!product) throw new Error(`Product not found: ${row.productId}`);
//             if (product.stock < row.quantity) {
//                 throw new Error(`Insufficient stock for product ${product.name}`);
//             }
//         }

//         const billNo = await generateBillNo();

//         const sale = await Sale.create(
//             {
//                 billNo,
//                 customerId,
//                 saleDate,
//                 subtotal,
//                 gstAmount: totalGst,
//                 discountAmount,
//                 totalAmount,
//                 paymentMode,
//                 paymentStatus: 'paid'
//             },
//             { transaction: t }
//         );

//         for (const row of itemRows) {
//             await SaleItem.create(
//                 {
//                     saleId: sale.id,
//                     ...row
//                 },
//                 { transaction: t }
//             );

//             const product = await Product.findByPk(row.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             await product.update({ stock: product.stock - row.quantity }, { transaction: t });
//         }

//         await t.commit();

//         const fullSale = await Sale.findByPk(sale.id, {
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: 'items', include: [Product] }
//             ]
//         });

//         res.status(201).json(fullSale);
//     } catch (err) {
//         await t.rollback();
//         console.error('Create sale error:', err);
//         res.status(500).json({ message: 'Failed to create sale', error: err.message });
//     }
// };

// exports.getSaleById = async (req, res) => {
//     try {
//         const sale = await Sale.findByPk(req.params.id, {
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: 'items', include: [Product] }
//             ]
//         });
//         if (!sale) return res.status(404).json({ message: 'Sale not found' });
//         res.json(sale);
//     } catch (err) {
//         console.error('Get sale error:', err);
//         res.status(500).json({ message: 'Failed to fetch sale', error: err.message });
//     }
// };

// exports.getSaleInvoiceHtml = async (req, res) => {
//     try {
//         const sale = await Sale.findByPk(req.params.id, {
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: 'items', include: [Product] }
//             ]
//         });
//         if (!sale) return res.status(404).send('Sale not found');

//         const html = renderSaleInvoiceHTML(sale);
//         res.setHeader('Content-Type', 'text/html');
//         res.send(html);
//     } catch (err) {
//         console.error('Sale invoice error:', err);
//         res.status(500).send('Failed to render sale invoice');
//     }
// };


// exports.getAllSales = async (req, res) => {
//     try {
//         const sales = await Sale.findAll({
//             order: [["id", "DESC"]],
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ]
//         });

//         res.json(sales);
//     } catch (err) {
//         console.error("Get all sales error:", err);
//         res.status(500).json({ message: "Failed to fetch sales", error: err.message });
//     }
// };


// exports.getSalesByCustomer = async (req, res) => {
//     try {
//         const { customerId } = req.params;

//         const sales = await Sale.findAll({
//             where: { customerId },
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ],
//             order: [["id", "DESC"]]
//         });

//         res.json(sales);
//     } catch (err) {
//         console.error("Get sales by customer error:", err);
//         res.status(500).json({ message: "Failed to fetch sales", error: err.message });
//     }
// };

// const { Op } = require("sequelize");

// exports.getSalesByDateRange = async (req, res) => {
//     try {
//         const { from, to } = req.query;

//         if (!from || !to) {
//             return res.status(400).json({ message: "from and to dates are required" });
//         }

//         const sales = await Sale.findAll({
//             where: {
//                 saleDate: {
//                     [Op.between]: [from, to]
//                 }
//             },
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ],
//             order: [["saleDate", "ASC"]]
//         });

//         res.json(sales);
//     } catch (err) {
//         console.error("Get sales by date range error:", err);
//         res.status(500).json({ message: "Failed to fetch sales", error: err.message });
//     }
// };

// exports.getSalesByMonth = async (req, res) => {
//     try {
//         const { year, month } = req.params;

//         const sales = await Sale.findAll({
//             where: sequelize.where(
//                 sequelize.fn("DATE_TRUNC", "month", sequelize.col("saleDate")),
//                 "=",
//                 `${year}-${month}-01`
//             ),
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ],
//             order: [["saleDate", "ASC"]]
//         });

//         res.json(sales);
//     } catch (err) {
//         console.error("Get sales by month error:", err);
//         res.status(500).json({ message: "Failed to fetch sales", error: err.message });
//     }
// };

// exports.getSalesByYear = async (req, res) => {
//     try {
//         const { year } = req.params;

//         const sales = await Sale.findAll({
//             where: sequelize.where(
//                 sequelize.fn("DATE_PART", "year", sequelize.col("saleDate")),
//                 year
//             ),
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ],
//             order: [["saleDate", "ASC"]]
//         });

//         res.json(sales);
//     } catch (err) {
//         console.error("Get sales by year error:", err);
//         res.status(500).json({ message: "Failed to fetch sales", error: err.message });
//     }
// };

// exports.getSalesByProduct = async (req, res) => {
//     try {
//         const { productId } = req.params;

//         const sales = await SaleItem.findAll({
//             where: { productId },
//             include: [
//                 {
//                     model: Sale,
//                     include: [Customer]
//                 },
//                 {
//                     model: Product
//                 }
//             ],
//             order: [["createdAt", "DESC"]]
//         });

//         res.json(sales);
//     } catch (err) {
//         console.error("Get sales by product error:", err);
//         res.status(500).json({ message: "Failed to fetch product sales", error: err.message });
//     }
// };

// exports.getSalesSummary = async (req, res) => {
//     try {
//         const summary = await Sale.findAll({
//             attributes: [
//                 [sequelize.fn("SUM", sequelize.col("totalAmount")), "totalSalesAmount"],
//                 [sequelize.fn("SUM", sequelize.col("gstAmount")), "totalGST"],
//                 [sequelize.fn("SUM", sequelize.col("discountAmount")), "totalDiscount"],
//                 [sequelize.fn("COUNT", sequelize.col("id")), "totalBills"]
//             ]
//         });

//         res.json(summary[0]);
//     } catch (err) {
//         console.error("Get sales summary error:", err);
//         res.status(500).json({ message: "Failed to fetch summary", error: err.message });
//     }
// };

// // exports.updateSale = async (req, res) => {
// //     const t = await sequelize.transaction();
// //     try {
// //         const saleId = req.params.id;
// //         const { customerId, saleDate, discountAmount = 0, items } = req.body;

// //         if (!items || !Array.isArray(items) || items.length === 0) {
// //             return res.status(400).json({ message: "Items are required" });
// //         }

// //         const sale = await Sale.findByPk(saleId, {
// //             include: [{ model: SaleItem, as: "items" }]
// //         });

// //         if (!sale) return res.status(404).json({ message: "Sale not found" });

// //         // 🔥 STEP 1: ROLLBACK OLD STOCK
// //         for (const oldItem of sale.items) {
// //             const product = await Product.findByPk(oldItem.productId, { transaction: t, lock: t.LOCK.UPDATE });
// //             await product.update({ stock: product.stock + oldItem.quantity }, { transaction: t });
// //         }

// //         // 🔥 STEP 2: DELETE OLD ITEMS
// //         await SaleItem.destroy({
// //             where: { saleId },
// //             transaction: t
// //         });

// //         // 🔥 STEP 3: RECALCULATE TOTALS
// //         let subtotal = 0;
// //         let totalGst = 0;
// //         let itemRows = [];

// //         for (const item of items) {
// //             const { productId, quantity, salePrice, gstPercent = 0 } = item;

// //             const base = quantity * salePrice;
// //             const gstAmount = (base * gstPercent) / 100;
// //             const lineTotal = base + gstAmount;

// //             subtotal += base;
// //             totalGst += gstAmount;

// //             itemRows.push({ productId, quantity, salePrice, gstPercent, gstAmount, lineTotal });
// //         }

// //         const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

// //         // 🔥 STEP 4: UPDATE SALE HEADER
// //         await sale.update(
// //             { customerId, saleDate, subtotal, gstAmount: totalGst, discountAmount, totalAmount },
// //             { transaction: t }
// //         );

// //         // 🔥 STEP 5: REINSERT NEW ITEMS & UPDATE STOCK
// //         for (const row of itemRows) {
// //             await SaleItem.create({ saleId, ...row }, { transaction: t });

// //             const product = await Product.findByPk(row.productId, { transaction: t, lock: t.LOCK.UPDATE });
// //             await product.update({ stock: product.stock - row.quantity }, { transaction: t });
// //         }

// //         await t.commit();

// //         const updatedSale = await Sale.findByPk(saleId, {
// //             include: [
// //                 { model: Customer },
// //                 { model: SaleItem, as: "items", include: [Product] }
// //             ]
// //         });

// //         res.json(updatedSale);

// //     } catch (err) {
// //         await t.rollback();
// //         console.error("Update sale error:", err);
// //         res.status(500).json({ message: "Failed to update sale", error: err.message });
// //     }
// // };


// exports.updateSale = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const saleId = req.params.id;
//         const { customerId, saleDate, discountAmount = 0, items } = req.body;

//         if (!items || !Array.isArray(items) || items.length === 0) {
//             return res.status(400).json({ message: "Items are required" });
//         }

//         const sale = await Sale.findByPk(saleId, {
//             include: [{ model: SaleItem, as: "items" }]
//         });

//         if (!sale) return res.status(404).json({ message: "Sale not found" });

//         // ✅ NEW VALIDATION: Check if sale contains the products from request
//         const originalProductIds = sale.items.map(item => item.productId);
//         const newProductIds = items.map(item => item.productId);

//         for (const pid of newProductIds) {
//             if (!originalProductIds.includes(pid)) {
//                 return res.status(400).json({
//                     message: `Product ID ${pid} is not part of this sale. Cannot add new products in update.`
//                 });
//             }
//         }

//         // 🔥 STEP 1: ROLLBACK OLD STOCK
//         for (const oldItem of sale.items) {
//             const product = await Product.findByPk(oldItem.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             await product.update({ stock: product.stock + oldItem.quantity }, { transaction: t });
//         }

//         // 🔥 STEP 2: DELETE OLD ITEMS
//         await SaleItem.destroy({ where: { saleId }, transaction: t });

//         // 🔥 STEP 3: RECALCULATE TOTALS
//         let subtotal = 0;
//         let totalGst = 0;
//         let itemRows = [];

//         for (const item of items) {
//             const { productId, quantity, salePrice, gstPercent = 0 } = item;

//             const base = quantity * salePrice;
//             const gstAmount = (base * gstPercent) / 100;
//             const lineTotal = base + gstAmount;

//             subtotal += base;
//             totalGst += gstAmount;

//             itemRows.push({ productId, quantity, salePrice, gstPercent, gstAmount, lineTotal });
//         }

//         const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

//         // 🔥 STEP 4: UPDATE SALE HEADER
//         await sale.update(
//             { customerId, saleDate, subtotal, gstAmount: totalGst, discountAmount, totalAmount },
//             { transaction: t }
//         );

//         // 🔥 STEP 5: REINSERT NEW ITEMS & UPDATE STOCK
//         for (const row of itemRows) {
//             await SaleItem.create({ saleId, ...row }, { transaction: t });

//             const product = await Product.findByPk(row.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             await product.update({ stock: product.stock - row.quantity }, { transaction: t });
//         }

//         await t.commit();

//         const updatedSale = await Sale.findByPk(saleId, {
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ]
//         });

//         res.json(updatedSale);

//     } catch (err) {
//         await t.rollback();
//         console.error("Update sale error:", err);
//         res.status(500).json({ message: "Failed to update sale", error: err.message });
//     }
// };


// exports.deleteSale = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const saleId = req.params.id;

//         const sale = await Sale.findByPk(saleId, {
//             include: [{ model: SaleItem, as: "items" }]
//         });

//         if (!sale) return res.status(404).json({ message: "Sale not found" });

//         // 🔥 STEP 1: ROLLBACK STOCK
//         for (const item of sale.items) {
//             const product = await Product.findByPk(item.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             await product.update({ stock: product.stock + item.quantity }, { transaction: t });
//         }

//         // 🔥 STEP 2: DELETE ITEMS
//         await SaleItem.destroy({ where: { saleId }, transaction: t });

//         // 🔥 STEP 3: DELETE SALE HEADER
//         await Sale.destroy({ where: { id: saleId }, transaction: t });

//         await t.commit();

//         res.json({ message: "Sale deleted successfully" });

//     } catch (err) {
//         await t.rollback();
//         console.error("Delete sale error:", err);
//         res.status(500).json({ message: "Failed to delete sale", error: err.message });
//     }
// };

// // 🔥 Generate PDF for Sales Invoice
// exports.getSaleInvoicePdf = async (req, res) => {
//     try {
//         const sale = await Sale.findByPk(req.params.id, {
//             include: [
//                 { model: Customer },
//                 { model: SaleItem, as: "items", include: [Product] }
//             ]
//         });

//         if (!sale) return res.status(404).send("Sale not found");

//         // Generate HTML using template
//         const html = renderSaleInvoiceHTML(sale);

//         // Launch Puppeteer
//         const browser = await puppeteer.launch({
//             headless: "new",
//             args: ["--no-sandbox", "--disable-setuid-sandbox"]
//         });

//         const page = await browser.newPage();
//         await page.setContent(html, { waitUntil: "networkidle0" });

//         // Convert to PDF
//         const pdfBuffer = await page.pdf({
//             format: "A4",
//             printBackground: true,
//             margin: { top: "20px", bottom: "20px" }
//         });

//         await browser.close();

//         // Return PDF file
//         res.set({
//             "Content-Type": "application/pdf",
//             "Content-Disposition": `attachment; filename=sale_invoice_${sale.id}.pdf`,
//             "Content-Length": pdfBuffer.length
//         });

//         return res.send(pdfBuffer);

//     } catch (err) {
//         console.error("PDF generation error:", err);
//         res.status(500).send("Failed to generate PDF");
//     }
// };




// controllers/saleController.js
const { sequelize, Sale, SaleItem, Product, Customer } = require('../models');
const { renderSaleInvoiceHTML } = require('../utils/invoiceTemplates');
const puppeteer = require('puppeteer');
const { Op } = require("sequelize");

// Auto-generate Bill No (company scoped)
async function generateBillNo(companyId) {
    const lastSale = await Sale.findOne({
        where: { companyId },
        order: [['id', 'DESC']]
    });

    const nextId = lastSale ? lastSale.id + 1 : 1;
    return "INV-" + String(nextId).padStart(6, '0');
}

// ======================================================
// CREATE SALE (COMPANY SCOPED)
// ======================================================
exports.createSale = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const companyId = req.companyId;
        const {
            customerId = null,
            saleDate,
            paymentMode = 'cash',
            discountAmount = 0
        } = req.body;

        let { items } = req.body;
        if (!items) return res.status(400).json({ message: "Sale items are required" });
        if (!Array.isArray(items)) items = [items];
        if (items.length === 0) return res.status(400).json({ message: "Sale items are required" });

        // validate customer (must belong to company)
        if (customerId) {
            const customer = await Customer.findOne({ where: { id: customerId, companyId } });
            if (!customer) return res.status(404).json({ message: "Customer not found for this company" });
        }

        let subtotal = 0;
        let totalGst = 0;

        const itemRows = [];

        // Validate stock & product ownership
        for (const item of items) {
            const { productId, quantity, salePrice, gstPercent = 0, itemDiscount = 0 } = item;

            const product = await Product.findOne({ where: { id: productId, companyId }, transaction: t, lock: t.LOCK.UPDATE });
            if (!product) return res.status(404).json({ message: `Product not found: ${productId}` });

            if (product.stock < quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }

            const base = quantity * salePrice;
            const gstAmount = (base * gstPercent) / 100;
            const lineTotal = base + gstAmount - itemDiscount;

            subtotal += base;
            totalGst += gstAmount;

            itemRows.push({
                productId,
                quantity,
                salePrice,
                gstPercent,
                gstAmount,
                discountAmount: itemDiscount,
                lineTotal
            });
        }

        const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

        const billNo = await generateBillNo(companyId);

        // CREATE SALE HEADER
        const sale = await Sale.create(
            {
                companyId,
                billNo,
                customerId,
                saleDate,
                subtotal,
                gstAmount: totalGst,
                discountAmount,
                totalAmount,
                paymentMode,
                paymentStatus: "paid"
            },
            { transaction: t }
        );

        // CREATE SALE ITEMS + UPDATE STOCK
        for (const row of itemRows) {
            await SaleItem.create(
                { companyId, saleId: sale.id, ...row },
                { transaction: t }
            );

            const product = await Product.findOne({
                where: { id: row.productId, companyId },
                transaction: t,
                lock: t.LOCK.UPDATE
            });

            await product.update(
                { stock: Number(product.stock) - Number(row.quantity) },
                { transaction: t }
            );
        }

        await t.commit();

        const fullSale = await Sale.findOne({
            where: { id: sale.id, companyId },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ]
        });

        res.status(201).json(fullSale);

    } catch (err) {
        await t.rollback();
        console.error("Create sale error:", err);
        res.status(500).json({ message: "Failed to create sale", error: err.message });
    }
};

// ======================================================
// GET SALE BY ID (COMPANY SCOPED)
// ======================================================
exports.getSaleById = async (req, res) => {
    try {
        const companyId = req.companyId;

        const sale = await Sale.findOne({
            where: { id: req.params.id, companyId },
            include: [
                { model: Customer },
                { model: SaleItem, as: 'items', include: [Product] }
            ]
        });

        if (!sale) return res.status(404).json({ message: "Sale not found" });

        res.json(sale);
    } catch (err) {
        console.error("Get sale error:", err);
        res.status(500).json({ message: "Failed to fetch sale", error: err.message });
    }
};

// ======================================================
// GET ALL SALES (COMPANY SCOPED)
// ======================================================
exports.getAllSales = async (req, res) => {
    try {
        const companyId = req.companyId;

        const sales = await Sale.findAll({
            where: { companyId },
            order: [["id", "DESC"]],
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ]
        });

        res.json(sales);
    } catch (err) {
        console.error("Get all sales error:", err);
        res.status(500).json({ message: "Failed to fetch sales", error: err.message });
    }
};

// ======================================================
// GET SALES BY CUSTOMER (COMPANY SCOPED)
// ======================================================
exports.getSalesByCustomer = async (req, res) => {
    try {
        const companyId = req.companyId;
        const { customerId } = req.params;

        const customer = await Customer.findOne({ where: { id: customerId, companyId } });
        if (!customer) return res.status(404).json({ message: "Customer not found for this company" });

        const sales = await Sale.findAll({
            where: { customerId, companyId },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ],
            order: [["id", "DESC"]]
        });

        res.json(sales);

    } catch (err) {
        console.error("Get sales by customer error:", err);
        res.status(500).json({ message: "Failed to fetch sales", error: err.message });
    }
};

// ======================================================
// GET SALES BY PRODUCT (COMPANY SCOPED)
// ======================================================
exports.getSalesByProduct = async (req, res) => {
    try {
        const productId = req.params.productId;
        const companyId = req.companyId;

        const sales = await SaleItem.findAll({
            where: { productId, companyId },
            include: [
                { model: Sale, include: [Customer] },
                { model: Product }
            ],
            order: [["createdAt", "DESC"]]
        });

        res.json(sales);
    } catch (err) {
        console.error("Get sales by product error:", err);
        res.status(500).json({ message: "Failed to fetch product sales", error: err.message });
    }
};

// ======================================================
// DATE FILTERED SALES (COMPANY SCOPED)
// ======================================================
exports.getSalesByDateRange = async (req, res) => {
    try {
        const { from, to } = req.query;
        const companyId = req.companyId;

        if (!from || !to) return res.status(400).json({ message: "from and to dates are required" });

        const sales = await Sale.findAll({
            where: {
                companyId,
                saleDate: { [Op.between]: [from, to] }
            },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ],
            order: [["saleDate", "ASC"]]
        });

        res.json(sales);

    } catch (err) {
        console.error("Get sales by date range error:", err);
        res.status(500).json({ message: "Failed to fetch sales", error: err.message });
    }
};

exports.getSalesByMonth = async (req, res) => {
    try {
        const { year, month } = req.params;
        const companyId = req.companyId;

        const sales = await Sale.findAll({
            where: {
                companyId,
                [Op.and]: sequelize.where(
                    sequelize.fn("DATE_TRUNC", "month", sequelize.col("saleDate")),
                    "=",
                    `${year}-${month}-01`
                )
            },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ],
            order: [["saleDate", "ASC"]]
        });

        res.json(sales);
    } catch (err) {
        console.error("Get sales by month error:", err);
        res.status(500).json({ message: "Failed to fetch sales", error: err.message });
    }
};

exports.getSalesByYear = async (req, res) => {
    try {
        const { year } = req.params;
        const companyId = req.companyId;

        const sales = await Sale.findAll({
            where: {
                companyId,
                [Op.and]: sequelize.where(
                    sequelize.fn("DATE_PART", "year", sequelize.col("saleDate")),
                    year
                )
            },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ],
            order: [["saleDate", "ASC"]]
        });

        res.json(sales);
    } catch (err) {
        console.error("Get sales by year error:", err);
        res.status(500).json({ message: "Failed to fetch sales", error: err.message });
    }
};

// ======================================================
// SALES SUMMARY (COMPANY SCOPED)
// ======================================================
exports.getSalesSummary = async (req, res) => {
    try {
        const companyId = req.companyId;

        const summary = await Sale.findAll({
            where: { companyId },
            attributes: [
                [sequelize.fn("SUM", sequelize.col("totalAmount")), "totalSalesAmount"],
                [sequelize.fn("SUM", sequelize.col("gstAmount")), "totalGST"],
                [sequelize.fn("SUM", sequelize.col("discountAmount")), "totalDiscount"],
                [sequelize.fn("COUNT", sequelize.col("id")), "totalBills"]
            ]
        });

        res.json(summary[0]);
    } catch (err) {
        console.error("Get sales summary error:", err);
        res.status(500).json({ message: "Failed to fetch summary", error: err.message });
    }
};

// ======================================================
// UPDATE SALE (Company Scoped + Safe Stock Rollback)
// ======================================================
exports.updateSale = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const saleId = req.params.id;
        const companyId = req.companyId;
        const { customerId, saleDate, discountAmount = 0, items } = req.body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "Items are required" });
        }

        const sale = await Sale.findOne({
            where: { id: saleId, companyId },
            include: [{ model: SaleItem, as: "items" }]
        });

        if (!sale) return res.status(404).json({ message: "Sale not found" });

        // rollback old stock
        for (const oldItem of sale.items) {
            const product = await Product.findOne({
                where: { id: oldItem.productId, companyId },
                transaction: t,
                lock: t.LOCK.UPDATE
            });
            await product.update(
                { stock: Number(product.stock) + Number(oldItem.quantity) },
                { transaction: t }
            );
        }

        // delete old items
        await SaleItem.destroy({
            where: { saleId, companyId },
            transaction: t
        });

        // recalc totals
        let subtotal = 0;
        let totalGst = 0;
        let itemRows = [];

        for (const item of items) {
            const { productId, quantity, salePrice, gstPercent = 0 } = item;

            const product = await Product.findOne({
                where: { id: productId, companyId },
                transaction: t,
                lock: t.LOCK.UPDATE
            });
            if (!product) throw new Error(`Product not found: ${productId}`);

            const base = quantity * salePrice;
            const gstAmount = (base * gstPercent) / 100;
            const lineTotal = base + gstAmount;

            subtotal += base;
            totalGst += gstAmount;

            itemRows.push({ productId, quantity, salePrice, gstPercent, gstAmount, lineTotal });
        }

        const totalAmount = subtotal + totalGst - Number(discountAmount);

        // update sale header
        await sale.update(
            { customerId, saleDate, subtotal, gstAmount: totalGst, discountAmount, totalAmount },
            { transaction: t }
        );

        // reinsert new items & update stock
        for (const row of itemRows) {
            await SaleItem.create({ companyId, saleId, ...row }, { transaction: t });

            const product = await Product.findOne({
                where: { id: row.productId, companyId },
                transaction: t,
                lock: t.LOCK.UPDATE
            });

            await product.update(
                { stock: Number(product.stock) - Number(row.quantity) },
                { transaction: t }
            );
        }

        await t.commit();

        const updatedSale = await Sale.findOne({
            where: { id: saleId, companyId },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ]
        });

        res.json(updatedSale);

    } catch (err) {
        await t.rollback();
        console.error("Update sale error:", err);
        res.status(500).json({ message: "Failed to update sale", error: err.message });
    }
};

// ======================================================
// DELETE SALE (COMPANY SCOPED)
// ======================================================
exports.deleteSale = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const saleId = req.params.id;
        const companyId = req.companyId;

        const sale = await Sale.findOne({
            where: { id: saleId, companyId },
            include: [{ model: SaleItem, as: "items" }]
        });

        if (!sale) return res.status(404).json({ message: "Sale not found" });

        // rollback stock
        for (const item of sale.items) {
            const product = await Product.findOne({
                where: { id: item.productId, companyId },
                transaction: t,
                lock: t.LOCK.UPDATE
            });

            await product.update(
                { stock: Number(product.stock) + Number(item.quantity) },
                { transaction: t }
            );
        }

        // delete items + sale
        await SaleItem.destroy({ where: { saleId, companyId }, transaction: t });
        await Sale.destroy({ where: { id: saleId, companyId }, transaction: t });

        await t.commit();

        res.json({ message: "Sale deleted successfully" });

    } catch (err) {
        await t.rollback();
        console.error("Delete sale error:", err);
        res.status(500).json({ message: "Failed to delete sale", error: err.message });
    }
};

// ======================================================
// SALE INVOICE PDF
// ======================================================
exports.getSaleInvoicePdf = async (req, res) => {
    try {
        const companyId = req.companyId;

        const sale = await Sale.findOne({
            where: { id: req.params.id, companyId },
            include: [
                { model: Customer },
                { model: SaleItem, as: "items", include: [Product] }
            ]
        });

        if (!sale) return res.status(404).send("Sale not found");

        const html = renderSaleInvoiceHTML(sale);

        const browser = await puppeteer.launch({
            headless: "new",
            args: ["--no-sandbox", "--disable-setuid-sandbox"]
        });

        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: "networkidle0" });

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            margin: { top: "20px", bottom: "20px" }
        });

        await browser.close();

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=sale_invoice_${sale.id}.pdf`,
            "Content-Length": pdfBuffer.length
        });

        return res.send(pdfBuffer);

    } catch (err) {
        console.error("PDF generation error:", err);
        res.status(500).send("Failed to generate PDF");
    }
};
