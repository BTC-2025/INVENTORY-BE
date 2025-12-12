// utils/invoiceTemplates.js
function formatDate(date) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-IN');
}

// exports.renderPurchaseInvoiceHTML = (purchase) => {
//     const { Supplier, items } = purchase;
//     return `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8" />
//   <title>Purchase Invoice #${purchase.invoiceNumber}</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; }
//     h1 { font-size: 20px; margin-bottom: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #ddd; padding: 8px; font-size: 13px; }
//     th { background: #f4f4f4; text-align: left; }
//     .totals { margin-top: 15px; width: 300px; float: right; }
//     .totals td { border: none; }
//   </style>
// </head>
// <body>
//   <h1>Purchase Invoice</h1>
//   <p><strong>Invoice No:</strong> ${purchase.invoiceNumber}</p>
//   <p><strong>Date:</strong> ${formatDate(purchase.purchaseDate)}</p>

//   <h3>Supplier Details</h3>
//   <p>
//     ${Supplier?.name || ''}<br/>
//     ${Supplier?.address || ''}<br/>
//     Phone: ${Supplier?.phone || ''}<br/>
//     GST: ${Supplier?.gstNumber || ''}
//   </p>

//   <table>
//     <thead>
//       <tr>
//         <th>#</th>
//         <th>Product</th>
//         <th>Qty</th>
//         <th>Purchase Price</th>
//         <th>GST %</th>
//         <th>GST Amt</th>
//         <th>Line Total</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${items
//             .map(
//                 (item, index) => `
//         <tr>
//           <td>${index + 1}</td>
//           <td>${item.Product?.name || ''}</td>
//           <td>${item.quantity}</td>
//           <td>${item.purchasePrice}</td>
//           <td>${item.gstPercent}</td>
//           <td>${item.gstAmount}</td>
//           <td>${item.lineTotal}</td>
//         </tr>
//       `
//             )
//             .join('')}
//     </tbody>
//   </table>

//   <table class="totals">
//     <tr><td>Subtotal:</td><td>${purchase.subtotal}</td></tr>
//     <tr><td>GST:</td><td>${purchase.gstAmount}</td></tr>
//     <tr><td>Discount:</td><td>${purchase.discountAmount}</td></tr>
//     <tr><td><strong>Total:</strong></td><td><strong>${purchase.totalAmount}</strong></td></tr>
//   </table>
// </body>
// </html>
// `;
// };


exports.renderPurchaseInvoiceHTML = (purchase) => {
  const { Supplier, items } = purchase;

  const formatDate = (date) => {
    const d = new Date(date);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  // STATIC LOGO URL (REPLACE WITH YOUR OWN IMAGE)
  const LOGO_URL = "https://www.burjtechconsultancy.com/static/media/logo.43b4c9c3c316706b1caa.png";

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Purchase Order #${purchase.invoiceNumber}</title>

<style>
  body { font-family: Arial, sans-serif; padding: 30px; }

  /* Right SIDE TITLE */
  .header-title {
    text-align: center;
    font-size: 28px;
    font-weight: bold;
    letter-spacing: 1px;
  }

  /* Logo + company block */
  .company-block {
    font-size: 14px;
    line-height: 1.4;
    margin-top: 10px;
  }

  .company-logo {
    height: 70px;
    margin-bottom: 10px;
  }

  .row {
    display: flex;
    justify-content: space-between;
    margin-top: 25px;
  }

  .box-block {
    width: 48%;
    font-size: 14px;
    line-height: 1.4;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 25px;
    font-size: 14px;
  }

  th, td {
    border: 1px solid #444;
    padding: 8px;
  }

  th {
    background: #eee;
    font-weight: bold;
  }

  .totals-table {
    width: 300px;
    float: right;
    margin-top: 20px;
  }

  .totals-table td {
    border: none;
    padding: 6px 4px;
    font-size: 14px;
  }
</style>
</head>
<body>

<!-- RIGHT SIDE TITLE -->
<div class="header-title">PURCHASE ORDER</div><br><br

<!-- STATIC LOGO + COMPANY DETAILS -->
<div class="company-block">
  <img src="${LOGO_URL}" class="company-logo" alt="Company Logo"><br>


  No.469 Pavalamalli St, Extn.<br>
  Narasimhapuram, Kakkalur<br>
  Tiruvallur - 602003<br>
  Phone: +91 9444369625<br>
  Email: burjtechconsultancy@gmail.com<br><br>

  The following number must appear on all related correspondence, shipping papers, and invoices:<br>
  <strong>P.O NUMBER: ${purchase.invoiceNumber}</strong>
</div>

<!-- TWO COLUMNS (TO / SHIP TO) -->
<div class="row">
  <div class="box-block">
    <strong>TO:</strong><br>
    ${Supplier?.name || ''}<br>
    ${Supplier?.address || ''}<br>
    Phone: ${Supplier?.phone || ''}<br>
    GST: ${Supplier?.gstNumber || ''}
  </div>

  <div class="box-block">
    <strong>SHIP TO:</strong><br>
    PLEASE INCLUDE AS MUCH INFORMATION AS POSSIBLE.<br>
    MAPS ARE VERY HELPFUL.<br><br>

    [Name]<br>
    [Company Name]<br>
    [Street Address]<br>
    [City, ST ZIP Code]<br>
    [Phone]
  </div>
</div>

<!-- PO DETAILS TABLE -->
<table>
  <tr>
    <th>P.O. DATE</th>
    <th>REQUISITIONER</th>
    <th>SHIPPED VIA</th>
    <th>SHIPPING DATE</th>
    <th>TERMS</th>
  </tr>
  <tr>
    <td>${formatDate(purchase.purchaseDate)}</td>
    <td>${purchase.requisitioner || "Your name here"}</td>
    <td>${purchase.shippedVia || "Will Call"}</td>
    <td>${formatDate(purchase.shippingDate || purchase.purchaseDate)}</td>
    <td>${purchase.terms || "Net 30"}</td>
  </tr>
</table>

<!-- ITEM TABLE -->
<table>
  <tr>
    <th>QTY</th>
    <th>UNIT</th>
    <th>DESCRIPTION</th>
    <th>UNIT PRICE</th>
    <th>TOTAL</th>
  </tr>

  ${items
      .map(
        (item) => `
      <tr>
        <td>${item.quantity}</td>
        <td>${item.Product.unit || ""}</td>
        <td>${item.Product?.name || ''}</td>
        <td>${item.purchasePrice}</td>
        <td>${item.lineTotal}</td>
      </tr>
    `
      )
      .join("")}
</table>

<!-- TOTALS -->
<table class="totals-table">
  <tr><td>SUBTOTAL:</td><td>${purchase.subtotal}</td></tr>
  <tr><td>SALES TAX (GST):</td><td>${purchase.gstAmount}</td></tr>
  <tr><td>DISCOUNT:</td><td>${purchase.discountAmount}</td></tr>
  <tr><td><strong>TOTAL:</strong></td><td><strong>${purchase.totalAmount}</strong></td></tr>
</table>

</body>
</html>
`;
};

// exports.renderSaleInvoiceHTML = (sale) => {
//   const { Customer, items } = sale;
//   return `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8" />
//   <title>Sale Invoice #${sale.billNo}</title>
//   <style>
//     body { font-family: Arial, sans-serif; padding: 20px; }
//     h1 { font-size: 20px; margin-bottom: 5px; }
//     table { width: 100%; border-collapse: collapse; margin-top: 15px; }
//     th, td { border: 1px solid #ddd; padding: 8px; font-size: 13px; }
//     th { background: #f4f4f4; text-align: left; }
//     .totals { margin-top: 15px; width: 300px; float: right; }
//     .totals td { border: none; }
//   </style>
// </head>
// <body>
//   <h1>Sale Invoice</h1>
//   <p><strong>Bill No:</strong> ${sale.billNo}</p>
//   <p><strong>Date:</strong> ${formatDate(sale.saleDate)}</p>

//   <h3>Customer Details</h3>
//   <p>
//     ${Customer?.name || 'Walk-in Customer'}<br/>
//     ${Customer?.address || ''}<br/>
//     Phone: ${Customer?.phone || ''}<br/>
//     GST: ${Customer?.gstNumber || ''}
//   </p>

//   <table>
//     <thead>
//       <tr>
//         <th>#</th>
//         <th>Product</th>
//         <th>Qty</th>
//         <th>Sale Price</th>
//         <th>GST %</th>
//         <th>GST Amt</th>
//         <th>Discount</th>
//         <th>Line Total</th>
//       </tr>
//     </thead>
//     <tbody>
//       ${items
//       .map(
//         (item, index) => `
//         <tr>
//           <td>${index + 1}</td>
//           <td>${item.Product?.name || ''}</td>
//           <td>${item.quantity}</td>
//           <td>${item.salePrice}</td>
//           <td>${item.gstPercent}</td>
//           <td>${item.gstAmount}</td>
//           <td>${item.discountAmount}</td>
//           <td>${item.lineTotal}</td>
//         </tr>
//       `
//       )
//       .join('')}
//     </tbody>
//   </table>

//   <table class="totals">
//     <tr><td>Subtotal:</td><td>${sale.subtotal}</td></tr>
//     <tr><td>GST:</td><td>${sale.gstAmount}</td></tr>
//     <tr><td>Discount:</td><td>${sale.discountAmount}</td></tr>
//     <tr><td><strong>Total:</strong></td><td><strong>${sale.totalAmount}</strong></td></tr>
//     <tr><td>Payment Mode:</td><td>${sale.paymentMode}</td></tr>
//   </table>
// </body>
// </html>
// `;
// };


// exports.renderSaleInvoiceHTML = (sale) => {
//   const { Customer, items } = sale;

//   const formatDate = (date) => {
//     const d = new Date(date);
//     return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
//   };

//   // STATIC LOGO URL — CHANGE THIS
//   const LOGO_URL = "https://www.burjtechconsultancy.com/static/media/logo.43b4c9c3c316706b1caa.png";

//   return `
// <!DOCTYPE html>
// <html>
// <head>
// <meta charset="UTF-8" />
// <title>Invoice #${sale.billNo}</title>

// <style>
//   body { font-family: Arial, sans-serif; padding: 20px; }

//   .header { display: flex; justify-content: space-between; align-items: center; }
//   .logo { height: 70px; }
//   .business-name { font-size: 28px; font-weight: bold; }

//   .section-title { font-weight: bold; margin-top: 20px; }

//   table { width: 100%; border-collapse: collapse; margin-top: 10px; }
//   th, td { border: 1px solid #000; padding: 6px; font-size: 13px; }
//   th { background: #f4f4f4; }

//   .invoice-box {
//     background: #c10000;
//     color: #fff;
//     padding: 20px;
//     width: 180px;
//     text-align: center;
//     font-size: 18px;
//     font-weight: bold;
//   }

//   .no-border td { border: none !important; }

//   .totals { width: 250px; float: right; margin-top: 15px; }
//   .totals td { border: 1px solid #000; padding: 5px; }

//   .footer-section { margin-top: 40px; font-size: 14px; }
//   .signature-line { width: 200px; border-bottom: 1px solid #000; }

// </style>

// </head>
// <body>

// <!-- HEADER -->
// <div class="header">
//   <div>
//     <img src="${LOGO_URL}" class="logo"/>
//   </div>

//   <div class="invoice-box">
//     PURCHASE<br>INVOICE
//   </div>
// </div>

// <!-- COMPANY ADDRESS -->
// <p>
//   No.469 Pavalamalli St, Extn<br>
//   Tiruvallur - 602003
//   Tamilnadu &nbsp;<br><strong>Phone:</strong> 9444369625&nbsp;&nbsp;
// </p>

// <!-- SHIP TO -->
// <p class="section-title">Ship To:</p>
// <p>
//   <strong>Company Address:</strong> _______________________________<br>
//   City, State: ____________________ &nbsp;&nbsp; Phone: ____________ &nbsp;&nbsp; Mobile: ____________
// </p>

// <!-- INVOICE INFO -->
// <table style="width: 250px;">
//   <tr><td>Date</td><td>${formatDate(sale.saleDate)}</td></tr>
//   <tr><td>Invoice #</td><td>${sale.billNo}</td></tr>
//   <tr><td>Customer #</td><td>${Customer?.id || "-"}</td></tr>
// </table>

// <!-- TOP INFORMATION TABLE -->
// <table>
//   <tr>
//     <th>Sales Person</th>
//     <th>Shipping Method</th>
//     <th>Shipping Terms</th>
//     <th>Payment Terms</th>
//     <th>Due Date</th>
//     <th>Delivery Date</th>
//   </tr>
//   <tr>
//     <td>${sale.salesPerson || "Sample Text"}</td>
//     <td>${sale.shipMethod || "Sample Text"}</td>
//     <td>${sale.shipTerms || "Sample Text"}</td>
//     <td>${sale.paymentTerms || "Sample Text"}</td>
//     <td>${formatDate(sale.dueDate || new Date())}</td>
//     <td>${formatDate(sale.deliveryDate || new Date())}</td>
//   </tr>
// </table>

// <!-- ITEM TABLE -->
// <table>
//   <tr>
//     <th>Item #</th>
//     <th>Quantity</th>
//     <th>Details</th>
//     <th>Unit Price ($)</th>
//     <th>Total Price ($)</th>
//   </tr>

//   ${items.map((item, i) => `
//     <tr>
//       <td>${i + 1}</td>
//       <td>${item.quantity}</td>
//       <td>${item.Product?.name || ""}</td>
//       <td>${item.salePrice}</td>
//       <td>${item.lineTotal}</td>
//     </tr>
//   `).join("")}
// </table>

// <!-- SPECIAL INFORMATION -->
// <p class="section-title">Special Information:</p>
// <p>
//   _______________________________________________<br>
//   _______________________________________________<br>
//   _______________________________________________
// </p>

// <!-- TOTALS SECTION -->
// <table class="totals">
//   <tr><td>Sub Total</td><td>${sale.subtotal}</td></tr>
//   <tr><td>Discount</td><td>${sale.discountAmount}</td></tr>
//   <tr><td>Tax/VAT Rate</td><td>${sale.taxRate || "-"}</td></tr>
//   <tr><td>Tax/VAT</td><td>${sale.gstAmount}</td></tr>
//   <tr><td>S & P</td><td>${sale.shippingCharge || 0}</td></tr>
//   <tr><td><strong>Grand Total</strong></td><td><strong>${sale.totalAmount}</strong></td></tr>
// </table>

// <!-- FOOTER -->
// <div class="footer-section">
//   Bank Name: ____________________________________ &nbsp;&nbsp; Signature: _______________________<br><br>
//   Company Registration #: ________________________<br><br>
//   Account #: ____________________________________ &nbsp;&nbsp; Signature: _______________________<br><br>
//   Tax Registration #: ____________________________
// </div>

// </body>
// </html>
// `;
// };



exports.renderSaleInvoiceHTML = (sale) => {
  const { Customer, items } = sale;

  const formatDate = (date) => {
    const d = new Date(date);
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
  };

  const LOGO_URL = "https://www.burjtechconsultancy.com/static/media/logo.43b4c9c3c316706b1caa.png";

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Invoice #${sale.billNo}</title>

<style>
  body { font-family: Arial, sans-serif; padding: 20px; }

  .header { display: flex; justify-content: space-between; align-items: center; }
  .logo { height: 70px; }
  .business-name { font-size: 28px; font-weight: bold; }

  .section-title { font-weight: bold; margin-top: 20px; }

  table { width: 100%; border-collapse: collapse; margin-top: 10px; }
  th, td { border: 1px solid #000; padding: 6px; font-size: 13px; }
  th { background: #f4f4f4; }

  .invoice-box {
    background: #c10000;
    color: #fff;
    padding: 20px;
    width: 180px;
    text-align: center;
    font-size: 18px;
    font-weight: bold;
  }

  .totals { width: 250px; float: right; margin-top: 15px; }
  .totals td { border: 1px solid #000; padding: 5px; }

  .footer-section { margin-top: 40px; font-size: 14px; }
</style>

</head>
<body>

<!-- HEADER -->
<div class="header">
  <div>
    <img src="${LOGO_URL}" class="logo"/>
  </div>

  <div class="invoice-box">
    PURCHASE<br>INVOICE
  </div>
</div>

<!-- COMPANY ADDRESS -->
<p>
  No.469 Pavalamalli St, Extn<br>
  Tiruvallur - 602003<br>
  Tamilnadu<br>
  <strong>Phone:</strong> 9444369625
</p>

<!-- SHIP TO (CUSTOMER DETAILS) -->
<p class="section-title">Ship To:</p>
<p>
  <strong>Name:</strong> ${Customer?.name || ''}<br>
  <strong>Address:</strong> ${Customer?.address || ''}<br>
  <strong>Phone:</strong> ${Customer?.phone || ''}<br>
  <strong>Email:</strong> ${Customer?.email || ''}<br>
  <strong>GST:</strong> ${Customer?.gstNumber || ''}<br>
</p>

<!-- INVOICE INFO -->
<table style="width: 250px;">
  <tr><td>Date</td><td>${formatDate(sale.saleDate)}</td></tr>
  <tr><td>Invoice #</td><td>${sale.billNo}</td></tr>
  <tr><td>Customer #</td><td>${Customer?.id || "-"}</td></tr>
</table>

<!-- TOP INFORMATION TABLE -->
<table>
  <tr>
    <th>Sales Person</th>
    <th>Shipping Method</th>
    <th>Shipping Terms</th>
    <th>Payment Terms</th>
    <th>Due Date</th>
    <th>Delivery Date</th>
  </tr>
  <tr>
    <td>${sale.salesPerson || "Sample Text"}</td>
    <td>${sale.shipMethod || "Sample Text"}</td>
    <td>${sale.shipTerms || "Sample Text"}</td>
    <td>${sale.paymentTerms || "Sample Text"}</td>
    <td>${formatDate(sale.dueDate || new Date())}</td>
    <td>${formatDate(sale.deliveryDate || new Date())}</td>
  </tr>
</table>

<!-- ITEM TABLE -->
<table>
  <tr>
    <th>Item #</th>
    <th>Quantity</th>
    <th>Details</th>
    <th>Unit Price ($)</th>
    <th>Total Price ($)</th>
  </tr>

  ${items.map((item, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${item.quantity}</td>
      <td>${item.Product?.name || ""}</td>
      <td>${item.salePrice}</td>
      <td>${item.lineTotal}</td>
    </tr>
  `).join("")}
</table>

<!-- SPECIAL INFORMATION -->
<p class="section-title">Special Information:</p>
<p>
  _______________________________________________<br>
  _______________________________________________<br>
  _______________________________________________
</p>

<!-- TOTALS SECTION -->
<table class="totals">
  <tr><td>Sub Total</td><td>${sale.subtotal}</td></tr>
  <tr><td>Discount</td><td>${sale.discountAmount}</td></tr>
  <tr><td>Tax/VAT Rate</td><td>${sale.taxRate || "-"}</td></tr>
  <tr><td>Tax/VAT</td><td>${sale.gstAmount}</td></tr>
  <tr><td>S & P</td><td>${sale.shippingCharge || 0}</td></tr>
  <tr><td><strong>Grand Total</strong></td><td><strong>${sale.totalAmount}</strong></td></tr>
</table>

<!-- FOOTER -->
<div class="footer-section">
  Bank Name: ____________________________________ &nbsp;&nbsp; Signature: _______________________<br><br>
  Company Registration #: ________________________<br><br>
  Account #: ____________________________________ &nbsp;&nbsp; Signature: _______________________<br><br>
  Tax Registration #: ____________________________
</div>

</body>
</html>
`;
};
