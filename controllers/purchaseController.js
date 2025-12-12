// // controllers/purchaseController.js
// const puppeteer = require("puppeteer");
// const { sequelize, Purchase, PurchaseItem, Product, Supplier } = require('../models');
// const { renderPurchaseInvoiceHTML } = require('../utils/invoiceTemplates');

// // Auto-generate Purchase Bill Number
// async function generatePurchaseInvoiceNumber() {
//     const lastInvoice = await Purchase.findOne({
//         order: [['id', 'DESC']]
//     });

//     const nextId = lastInvoice ? lastInvoice.id + 1 : 1;
//     return "PB-" + String(nextId).padStart(6, '0'); // Example: PB-000001
// }

// exports.createPurchase = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const { supplierId, purchaseDate, discountAmount = 0, items } = req.body;

//         // invoiceNumber is auto generated, so not taken from body
//         const invoiceNumber = await generatePurchaseInvoiceNumber();

//         if (!items || !Array.isArray(items) || items.length === 0) {
//             return res.status(400).json({ message: 'Purchase items are required' });
//         }

//         let subtotal = 0;
//         let totalGst = 0;

//         // Pre-calc totals
//         const itemRows = [];
//         for (const item of items) {
//             const { productId, quantity, purchasePrice, gstPercent = 0 } = item;
//             const lineBase = quantity * purchasePrice;
//             const gstAmount = (lineBase * gstPercent) / 100;
//             const lineTotal = lineBase + gstAmount;

//             subtotal += lineBase;
//             totalGst += gstAmount;

//             itemRows.push({ productId, quantity, purchasePrice, gstPercent, gstAmount, lineTotal });
//         }

//         const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

//         // Create purchase header
//         const purchase = await Purchase.create(
//             {
//                 supplierId,
//                 invoiceNumber,  // auto generated
//                 purchaseDate,
//                 subtotal,
//                 gstAmount: totalGst,
//                 discountAmount,
//                 totalAmount
//             },
//             { transaction: t }
//         );

//         // Create purchase items & update stock
//         for (const row of itemRows) {
//             await PurchaseItem.create(
//                 {
//                     purchaseId: purchase.id,
//                     ...row
//                 },
//                 { transaction: t }
//             );

//             const product = await Product.findByPk(row.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             if (!product) throw new Error(`Product not found: ${row.productId}`);

//             const newStock = product.stock + row.quantity;
//             await product.update({ stock: newStock }, { transaction: t });
//         }

//         await t.commit();

//         const fullPurchase = await Purchase.findByPk(purchase.id, {
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: 'items', include: [Product] }
//             ]
//         });

//         res.status(201).json(fullPurchase);
//     } catch (err) {
//         await t.rollback();
//         console.error('Create purchase error:', err);
//         res.status(500).json({ message: 'Failed to create purchase', error: err.message });
//     }
// };

// exports.getPurchaseById = async (req, res) => {
//     if (isNaN(req.params.id)) {
//         return res.status(400).json({ message: "Invalid purchase ID" });
//     }
//     try {
//         const purchase = await Purchase.findByPk(req.params.id, {
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: 'items', include: [Product] }
//             ]
//         });
//         if (!purchase) return res.status(404).json({ message: 'Purchase not found' });

//         res.json(purchase);
//     } catch (err) {
//         console.error('Get purchase error:', err);
//         res.status(500).json({ message: 'Failed to fetch purchase', error: err.message });
//     }
// };

// exports.getPurchaseInvoiceHtml = async (req, res) => {
//     try {
//         const purchase = await Purchase.findByPk(req.params.id, {
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: 'items', include: [Product] }
//             ]
//         });
//         if (!purchase) return res.status(404).send('Purchase not found');

//         const html = renderPurchaseInvoiceHTML(purchase);
//         res.setHeader('Content-Type', 'text/html');
//         res.send(html);
//     } catch (err) {
//         console.error('Purchase invoice error:', err);
//         res.status(500).send('Failed to render purchase invoice');
//     }
// };

// exports.getPurchaseInvoicePdf = async (req, res) => {
//     try {
//         const purchase = await Purchase.findByPk(req.params.id, {
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ]
//         });

//         if (!purchase) return res.status(404).send("Purchase not found");

//         // Get the invoice HTML
//         const html = renderPurchaseInvoiceHTML(purchase);

//         // Launch headless chrome
//         const browser = await puppeteer.launch({
//             headless: "new",
//             args: ["--no-sandbox", "--disable-setuid-sandbox"]
//         });

//         const page = await browser.newPage();
//         await page.setContent(html, { waitUntil: "networkidle0" });

//         // Generate PDF
//         const pdfBuffer = await page.pdf({
//             format: "A4",
//             printBackground: true,
//             margin: { top: "20px", bottom: "20px" }
//         });

//         await browser.close();

//         // Send as PDF download
//         res.set({
//             "Content-Type": "application/pdf",
//             "Content-Disposition": `attachment; filename=purchase_invoice_${purchase.id}.pdf`,
//             "Content-Length": pdfBuffer.length
//         });

//         return res.send(pdfBuffer);

//     } catch (err) {
//         console.error("PDF generation error:", err);
//         res.status(500).send("Failed to generate PDF");
//     }
// };




// exports.getAllPurchases = async (req, res) => {
//     try {
//         const purchases = await Purchase.findAll({
//             order: [["id", "DESC"]],
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ]
//         });

//         res.json(purchases);
//     } catch (err) {
//         console.error("Get all purchases error:", err);
//         res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
//     }
// };


// exports.getPurchasesBySupplier = async (req, res) => {
//     try {
//         const { supplierId } = req.params;
//         const supplier = await Supplier.findByPk(supplierId)
//         if (!supplier) {
//             return res.status(404).json({ message: "Supplier not found" })
//         }

//         const purchases = await Purchase.findAll({
//             where: { supplierId },
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ],
//             order: [["id", "DESC"]]
//         });

//         res.json(purchases);
//     } catch (err) {
//         console.error("Get purchases by supplier error:", err);
//         res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
//     }
// };

// const { Op } = require("sequelize");

// exports.getPurchasesByDateRange = async (req, res) => {
//     try {
//         const { from, to } = req.query;

//         if (!from || !to) {
//             return res.status(400).json({ message: "from and to dates are required" });
//         }

//         const purchases = await Purchase.findAll({
//             where: {
//                 purchaseDate: {
//                     [Op.between]: [from, to]
//                 }
//             },
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ],
//             order: [["purchaseDate", "ASC"]]
//         });

//         res.json(purchases);
//     } catch (err) {
//         console.error("Get purchases by date range error:", err);
//         res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
//     }
// };



// exports.getPurchasesByMonth = async (req, res) => {
//     try {
//         const { year, month } = req.params;

//         const purchases = await Purchase.findAll({
//             where: sequelize.where(
//                 sequelize.fn("DATE_TRUNC", "month", sequelize.col("purchaseDate")),
//                 "=",
//                 `${year}-${month}-01`
//             ),
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ],
//             order: [["purchaseDate", "ASC"]]
//         });

//         res.json(purchases);
//     } catch (err) {
//         console.error("Get purchases by month error:", err);
//         res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
//     }
// };

// exports.getPurchasesByYear = async (req, res) => {
//     try {
//         const { year } = req.params;

//         const purchases = await Purchase.findAll({
//             where: sequelize.where(
//                 sequelize.fn("DATE_PART", "year", sequelize.col("purchaseDate")),
//                 year
//             ),
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ],
//             order: [["purchaseDate", "ASC"]]
//         });

//         res.json(purchases);
//     } catch (err) {
//         console.error("Get purchases by year error:", err);
//         res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
//     }
// };

// exports.getPurchaseSummary = async (req, res) => {
//     try {
//         const summary = await Purchase.findAll({
//             attributes: [
//                 [sequelize.fn("SUM", sequelize.col("totalAmount")), "totalPurchaseAmount"],
//                 [sequelize.fn("SUM", sequelize.col("gstAmount")), "totalGST"],
//                 [sequelize.fn("SUM", sequelize.col("discountAmount")), "totalDiscount"],
//                 [sequelize.fn("COUNT", sequelize.col("id")), "totalBills"]
//             ]
//         });

//         res.json(summary[0]);
//     } catch (err) {
//         console.error("Get purchase summary error:", err);
//         res.status(500).json({ message: "Failed to fetch summary", error: err.message });
//     }
// };

// exports.getPurchasesByProduct = async (req, res) => {
//     try {
//         const { productId } = req.params;

//         const purchases = await PurchaseItem.findAll({
//             where: { productId },
//             include: [
//                 {
//                     model: Purchase,
//                     include: [Supplier]
//                 },
//                 {
//                     model: Product
//                 }
//             ],
//             order: [["createdAt", "DESC"]]
//         });

//         res.json(purchases);
//     } catch (err) {
//         console.error("Get purchases by product error:", err);
//         res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
//     }
// };

// exports.getSupplierWisePurchaseHistory = async (req, res) => {
//     try {
//         const { productId } = req.params;

//         const result = await PurchaseItem.findAll({
//             where: { productId },
//             include: [
//                 {
//                     model: Purchase,
//                     include: [Supplier]
//                 }
//             ],
//             order: [["createdAt", "DESC"]]
//         });

//         res.json(result);
//     } catch (err) {
//         console.error("Supplier-wise purchase history error:", err);
//         res.status(500).json({ message: "Failed", error: err.message });
//     }
// };


// exports.updatePurchase = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const purchaseId = req.params.id;
//         const { supplierId, purchaseDate, discountAmount = 0, items } = req.body;

//         if (!items || !Array.isArray(items) || items.length === 0) {
//             return res.status(400).json({ message: "Items are required" });
//         }

//         const purchase = await Purchase.findByPk(purchaseId, {
//             include: [{ model: PurchaseItem, as: "items" }]
//         });

//         if (!purchase) return res.status(404).json({ message: "Purchase not found" });

//         // 🔥 STEP 1: ROLLBACK OLD STOCK
//         for (const oldItem of purchase.items) {
//             const product = await Product.findByPk(oldItem.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             await product.update(
//                 { stock: product.stock - oldItem.quantity },
//                 { transaction: t }
//             );
//         }

//         // 🔥 STEP 2: DELETE OLD PURCHASE ITEMS
//         await PurchaseItem.destroy({
//             where: { purchaseId },
//             transaction: t
//         });

//         // 🔥 STEP 3: RECALCULATE TOTALS WITH NEW ITEMS
//         let subtotal = 0;
//         let totalGst = 0;
//         let itemRows = [];

//         for (const item of items) {
//             const { productId, quantity, purchasePrice, gstPercent = 0 } = item;

//             const base = quantity * purchasePrice;
//             const gstAmount = (base * gstPercent) / 100;
//             const lineTotal = base + gstAmount;

//             subtotal += base;
//             totalGst += gstAmount;

//             itemRows.push({ productId, quantity, purchasePrice, gstPercent, gstAmount, lineTotal });
//         }

//         const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

//         // 🔥 STEP 4: UPDATE PURCHASE HEADER
//         await purchase.update(
//             {
//                 supplierId,
//                 purchaseDate,
//                 subtotal,
//                 gstAmount: totalGst,
//                 discountAmount,
//                 totalAmount
//             },
//             { transaction: t }
//         );

//         // 🔥 STEP 5: REINSERT NEW PURCHASE ITEMS & UPDATE STOCK
//         for (const row of itemRows) {
//             await PurchaseItem.create(
//                 { purchaseId, ...row },
//                 { transaction: t }
//             );

//             const product = await Product.findByPk(row.productId, { transaction: t, lock: t.LOCK.UPDATE });
//             await product.update(
//                 { stock: product.stock + row.quantity },
//                 { transaction: t }
//             );
//         }

//         await t.commit();

//         const updatedPurchase = await Purchase.findByPk(purchaseId, {
//             include: [
//                 { model: Supplier },
//                 { model: PurchaseItem, as: "items", include: [Product] }
//             ]
//         });

//         res.json(updatedPurchase);

//     } catch (err) {
//         await t.rollback();
//         console.error("Update purchase error:", err);
//         res.status(500).json({ message: "Failed to update purchase", error: err.message });
//     }
// };


// exports.deletePurchase = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const purchaseId = req.params.id;

//         const purchase = await Purchase.findByPk(purchaseId, {
//             include: [{ model: PurchaseItem, as: "items" }]
//         });

//         if (!purchase) return res.status(404).json({ message: "Purchase not found" });

//         // 🔥 STEP 1: ROLLBACK STOCK
//         for (const item of purchase.items) {
//             const product = await Product.findByPk(item.productId, {
//                 transaction: t,
//                 lock: t.LOCK.UPDATE
//             });

//             await product.update(
//                 { stock: product.stock - item.quantity },
//                 { transaction: t }
//             );
//         }

//         // 🔥 STEP 2: DELETE PURCHASE ITEMS
//         await PurchaseItem.destroy({
//             where: { purchaseId },
//             transaction: t
//         });

//         // 🔥 STEP 3: DELETE PURCHASE HEADER
//         await Purchase.destroy({
//             where: { id: purchaseId },
//             transaction: t
//         });

//         await t.commit();

//         res.json({ message: "Purchase deleted successfully" });

//     } catch (err) {
//         await t.rollback();
//         console.error("Delete purchase error:", err);
//         res.status(500).json({ message: "Failed to delete purchase", error: err.message });
//     }
// };






// controllers/purchaseController.js
const puppeteer = require("puppeteer");
const { sequelize, Purchase, PurchaseItem, Product, Supplier } = require('../models');
const { renderPurchaseInvoiceHTML } = require('../utils/invoiceTemplates');
const { Op } = require("sequelize");

// Auto-generate Purchase Bill Number (company scoped)
async function generatePurchaseInvoiceNumber(companyId) {
    const lastInvoice = await Purchase.findOne({
        where: { companyId },
        order: [['id', 'DESC']]
    });

    const nextId = lastInvoice ? lastInvoice.id + 1 : 1;
    return "PB-" + String(nextId).padStart(6, '0'); // Example: PB-000001
}

exports.createPurchase = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const { supplierId, purchaseDate, discountAmount = 0 } = req.body;
        let { items } = req.body;

        // normalize items: accept single object or array
        if (!items) return res.status(400).json({ message: 'Purchase items are required' });
        if (!Array.isArray(items)) items = [items];
        if (items.length === 0) return res.status(400).json({ message: 'Purchase items are required' });

        const companyId = req.companyId;

        // validate supplier belongs to company
        const supplier = await Supplier.findOne({ where: { id: supplierId, companyId } });
        if (!supplier) return res.status(404).json({ message: "Supplier not found for this company" });

        // invoiceNumber auto generated per company
        const invoiceNumber = await generatePurchaseInvoiceNumber(companyId);

        let subtotal = 0;
        let totalGst = 0;

        // Pre-calc totals and validate products
        const itemRows = [];
        for (const item of items) {
            const { productId, quantity, purchasePrice, gstPercent = 0 } = item;

            if (!productId || !quantity || !purchasePrice) {
                return res.status(400).json({ message: "Each item must include productId, quantity and purchasePrice" });
            }

            // ensure product belongs to same company
            const product = await Product.findOne({ where: { id: productId, companyId }, transaction: t, lock: t.LOCK.UPDATE });
            if (!product) {
                return res.status(404).json({ message: `Product not found or does not belong to your company: ${productId}` });
            }

            const lineBase = Number(quantity) * Number(purchasePrice);
            const gstAmount = (lineBase * Number(gstPercent)) / 100;
            const lineTotal = lineBase + gstAmount;

            subtotal += lineBase;
            totalGst += gstAmount;

            itemRows.push({
                productId,
                quantity,
                purchasePrice,
                gstPercent,
                gstAmount,
                lineTotal
            });
        }

        const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

        // Create purchase header with companyId
        const purchase = await Purchase.create(
            {
                companyId,
                supplierId,
                invoiceNumber,
                purchaseDate,
                subtotal,
                gstAmount: totalGst,
                discountAmount,
                totalAmount
            },
            { transaction: t }
        );

        // Create purchase items & update stock
        for (const row of itemRows) {
            await PurchaseItem.create(
                {
                    companyId,
                    purchaseId: purchase.id,
                    ...row
                },
                { transaction: t }
            );

            // update product stock (product already fetched earlier? refetch for safety with lock)
            const product = await Product.findOne({ where: { id: row.productId, companyId }, transaction: t, lock: t.LOCK.UPDATE });
            // product should exist, but double-check
            if (!product) throw new Error(`Product not found during stock update: ${row.productId}`);

            const newStock = Number(product.stock) + Number(row.quantity);
            await product.update({ stock: newStock }, { transaction: t });
        }

        await t.commit();

        const fullPurchase = await Purchase.findOne({
            where: { id: purchase.id, companyId },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: 'items', include: [Product] }
            ]
        });

        res.status(201).json(fullPurchase);

    } catch (err) {
        await t.rollback();
        console.error('Create purchase error:', err);
        res.status(500).json({ message: 'Failed to create purchase', error: err.message });
    }
};

exports.getPurchaseById = async (req, res) => {
    if (isNaN(req.params.id)) {
        return res.status(400).json({ message: "Invalid purchase ID" });
    }
    try {
        const id = req.params.id;
        const companyId = req.companyId;

        const purchase = await Purchase.findOne({
            where: { id, companyId },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: 'items', include: [Product] }
            ]
        });

        if (!purchase) return res.status(404).json({ message: 'Purchase not found' });

        res.json(purchase);
    } catch (err) {
        console.error('Get purchase error:', err);
        res.status(500).json({ message: 'Failed to fetch purchase', error: err.message });
    }
};

exports.getPurchaseInvoiceHtml = async (req, res) => {
    try {
        const id = req.params.id;
        const companyId = req.companyId;

        const purchase = await Purchase.findOne({
            where: { id, companyId },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: 'items', include: [Product] }
            ]
        });
        if (!purchase) return res.status(404).send('Purchase not found');

        const html = renderPurchaseInvoiceHTML(purchase);
        res.setHeader('Content-Type', 'text/html');
        res.send(html);
    } catch (err) {
        console.error('Purchase invoice error:', err);
        res.status(500).send('Failed to render purchase invoice');
    }
};

exports.getPurchaseInvoicePdf = async (req, res) => {
    try {
        const id = req.params.id;
        const companyId = req.companyId;

        const purchase = await Purchase.findOne({
            where: { id, companyId },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ]
        });

        if (!purchase) return res.status(404).send("Purchase not found");

        // Get the invoice HTML
        const html = renderPurchaseInvoiceHTML(purchase);

        // Launch headless chrome
        const browser = await puppeteer.launch({
            headless: "new",
            args: ["--no-sandbox", "--disable-setuid-sandbox"]
        });

        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: "networkidle0" });

        // Generate PDF
        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            margin: { top: "20px", bottom: "20px" }
        });

        await browser.close();

        // Send as PDF download
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=purchase_invoice_${purchase.id}.pdf`,
            "Content-Length": pdfBuffer.length
        });

        return res.send(pdfBuffer);

    } catch (err) {
        console.error("PDF generation error:", err);
        res.status(500).send("Failed to generate PDF");
    }
};

exports.getAllPurchases = async (req, res) => {
    try {
        const companyId = req.companyId;

        const purchases = await Purchase.findAll({
            where: { companyId },
            order: [["id", "DESC"]],
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ]
        });

        res.json(purchases);
    } catch (err) {
        console.error("Get all purchases error:", err);
        res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
    }
};

exports.getPurchasesBySupplier = async (req, res) => {
    try {
        const companyId = req.companyId;
        const { supplierId } = req.params;

        // ensure supplier belongs to company
        const supplier = await Supplier.findOne({ where: { id: supplierId, companyId } });
        if (!supplier) return res.status(404).json({ message: "Supplier not found for this company" });

        const purchases = await Purchase.findAll({
            where: { supplierId, companyId },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ],
            order: [["id", "DESC"]]
        });

        res.json(purchases);
    } catch (err) {
        console.error("Get purchases by supplier error:", err);
        res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
    }
};

exports.getPurchasesByDateRange = async (req, res) => {
    try {
        const { from, to } = req.query;
        const companyId = req.companyId;

        if (!from || !to) {
            return res.status(400).json({ message: "from and to dates are required" });
        }

        const purchases = await Purchase.findAll({
            where: {
                companyId,
                purchaseDate: {
                    [Op.between]: [from, to]
                }
            },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ],
            order: [["purchaseDate", "ASC"]]
        });

        res.json(purchases);
    } catch (err) {
        console.error("Get purchases by date range error:", err);
        res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
    }
};

exports.getPurchasesByMonth = async (req, res) => {
    try {
        const { year, month } = req.params;
        const companyId = req.companyId;

        const purchases = await Purchase.findAll({
            where: {
                companyId,
                [Op.and]: sequelize.where(
                    sequelize.fn("DATE_TRUNC", "month", sequelize.col("purchaseDate")),
                    "=",
                    `${year}-${month}-01`
                )
            },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ],
            order: [["purchaseDate", "ASC"]]
        });

        res.json(purchases);
    } catch (err) {
        console.error("Get purchases by month error:", err);
        res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
    }
};

exports.getPurchasesByYear = async (req, res) => {
    try {
        const { year } = req.params;
        const companyId = req.companyId;

        const purchases = await Purchase.findAll({
            where: {
                companyId,
                [Op.and]: sequelize.where(
                    sequelize.fn("DATE_PART", "year", sequelize.col("purchaseDate")),
                    year
                )
            },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ],
            order: [["purchaseDate", "ASC"]]
        });

        res.json(purchases);
    } catch (err) {
        console.error("Get purchases by year error:", err);
        res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
    }
};

exports.getPurchaseSummary = async (req, res) => {
    try {
        const companyId = req.companyId;

        const summary = await Purchase.findAll({
            where: { companyId },
            attributes: [
                [sequelize.fn("SUM", sequelize.col("totalAmount")), "totalPurchaseAmount"],
                [sequelize.fn("SUM", sequelize.col("gstAmount")), "totalGST"],
                [sequelize.fn("SUM", sequelize.col("discountAmount")), "totalDiscount"],
                [sequelize.fn("COUNT", sequelize.col("id")), "totalBills"]
            ]
        });

        res.json(summary[0]);
    } catch (err) {
        console.error("Get purchase summary error:", err);
        res.status(500).json({ message: "Failed to fetch summary", error: err.message });
    }
};

exports.getPurchasesByProduct = async (req, res) => {
    try {
        const { productId } = req.params;
        const companyId = req.companyId;

        const purchases = await PurchaseItem.findAll({
            where: { productId, companyId },
            include: [
                {
                    model: Purchase,
                    include: [Supplier]
                },
                {
                    model: Product
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        res.json(purchases);
    } catch (err) {
        console.error("Get purchases by product error:", err);
        res.status(500).json({ message: "Failed to fetch purchases", error: err.message });
    }
};

exports.getSupplierWisePurchaseHistory = async (req, res) => {
    try {
        const { productId } = req.params;
        const companyId = req.companyId;

        const result = await PurchaseItem.findAll({
            where: { productId, companyId },
            include: [
                {
                    model: Purchase,
                    include: [Supplier]
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        res.json(result);
    } catch (err) {
        console.error("Supplier-wise purchase history error:", err);
        res.status(500).json({ message: "Failed", error: err.message });
    }
};


exports.updatePurchase = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const purchaseId = req.params.id;
        const { supplierId, purchaseDate, discountAmount = 0, items } = req.body;
        const companyId = req.companyId;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "Items are required" });
        }

        const purchase = await Purchase.findOne({
            where: { id: purchaseId, companyId },
            include: [{ model: PurchaseItem, as: "items" }]
        });

        if (!purchase) return res.status(404).json({ message: "Purchase not found" });

        // verify supplier belongs to company
        const supplier = await Supplier.findOne({ where: { id: supplierId, companyId } });
        if (!supplier) return res.status(404).json({ message: "Supplier not found for this company" });

        // 🔥 STEP 1: ROLLBACK OLD STOCK (subtract old quantities)
        for (const oldItem of purchase.items) {
            const product = await Product.findOne({ where: { id: oldItem.productId, companyId }, transaction: t, lock: t.LOCK.UPDATE });
            if (!product) throw new Error(`Product not found during rollback: ${oldItem.productId}`);
            await product.update(
                { stock: Number(product.stock) - Number(oldItem.quantity) },
                { transaction: t }
            );
        }

        // 🔥 STEP 2: DELETE OLD PURCHASE ITEMS
        await PurchaseItem.destroy({
            where: { purchaseId, companyId },
            transaction: t
        });

        // 🔥 STEP 3: RECALCULATE TOTALS WITH NEW ITEMS
        let subtotal = 0;
        let totalGst = 0;
        let itemRows = [];

        for (const item of items) {
            const { productId, quantity, purchasePrice, gstPercent = 0 } = item;

            // ensure product belongs to company
            const product = await Product.findOne({ where: { id: productId, companyId }, transaction: t, lock: t.LOCK.UPDATE });
            if (!product) throw new Error(`Product not found: ${productId}`);

            const base = Number(quantity) * Number(purchasePrice);
            const gstAmount = (base * Number(gstPercent)) / 100;
            const lineTotal = base + gstAmount;

            subtotal += base;
            totalGst += gstAmount;

            itemRows.push({ productId, quantity, purchasePrice, gstPercent, gstAmount, lineTotal });
        }

        const totalAmount = subtotal + totalGst - Number(discountAmount || 0);

        // 🔥 STEP 4: UPDATE PURCHASE HEADER
        await purchase.update(
            {
                supplierId,
                purchaseDate,
                subtotal,
                gstAmount: totalGst,
                discountAmount,
                totalAmount
            },
            { transaction: t }
        );

        // 🔥 STEP 5: REINSERT NEW PURCHASE ITEMS & UPDATE STOCK
        for (const row of itemRows) {
            await PurchaseItem.create(
                { companyId, purchaseId, ...row },
                { transaction: t }
            );

            const product = await Product.findOne({ where: { id: row.productId, companyId }, transaction: t, lock: t.LOCK.UPDATE });
            await product.update(
                { stock: Number(product.stock) + Number(row.quantity) },
                { transaction: t }
            );
        }

        await t.commit();

        const updatedPurchase = await Purchase.findOne({
            where: { id: purchaseId, companyId },
            include: [
                { model: Supplier },
                { model: PurchaseItem, as: "items", include: [Product] }
            ]
        });

        res.json(updatedPurchase);

    } catch (err) {
        await t.rollback();
        console.error("Update purchase error:", err);
        res.status(500).json({ message: "Failed to update purchase", error: err.message });
    }
};


exports.deletePurchase = async (req, res) => {
    const t = await sequelize.transaction();
    try {
        const purchaseId = req.params.id;
        const companyId = req.companyId;

        const purchase = await Purchase.findOne({
            where: { id: purchaseId, companyId },
            include: [{ model: PurchaseItem, as: "items" }]
        });

        if (!purchase) return res.status(404).json({ message: "Purchase not found" });

        // 🔥 STEP 1: ROLLBACK STOCK
        for (const item of purchase.items) {
            const product = await Product.findOne({
                where: { id: item.productId, companyId },
                transaction: t,
                lock: t.LOCK.UPDATE
            });

            if (!product) throw new Error(`Product not found during delete rollback: ${item.productId}`);

            await product.update(
                { stock: Number(product.stock) - Number(item.quantity) },
                { transaction: t }
            );
        }

        // 🔥 STEP 2: DELETE PURCHASE ITEMS
        await PurchaseItem.destroy({
            where: { purchaseId, companyId },
            transaction: t
        });

        // 🔥 STEP 3: DELETE PURCHASE HEADER
        await Purchase.destroy({
            where: { id: purchaseId, companyId },
            transaction: t
        });

        await t.commit();

        res.json({ message: "Purchase deleted successfully" });

    } catch (err) {
        await t.rollback();
        console.error("Delete purchase error:", err);
        res.status(500).json({ message: "Failed to delete purchase", error: err.message });
    }
};
