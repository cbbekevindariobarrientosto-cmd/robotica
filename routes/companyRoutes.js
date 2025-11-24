const express = require('express');
const router = express.Router();
const CompanyController = require('../controllers/companyController');

router.get('/', CompanyController.getCompanyInfo);
router.put('/', CompanyController.updateCompanyInfo);

module.exports = router;
