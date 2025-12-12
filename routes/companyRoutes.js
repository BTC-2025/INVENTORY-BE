const express = require("express");
const router = express.Router();
const companyController = require("../controllers/companyController");

// STEP 1 → Create company
router.post("/create-first", companyController.createCompany);

// STEP 2 → Create first admin for that company
router.post("/create-first-admin", companyController.createFirstAdmin);

module.exports = router;
