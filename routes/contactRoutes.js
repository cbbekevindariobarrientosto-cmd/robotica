const express = require('express');
const router = express.Router();
const ContactController = require('../controllers/contactController');

router.get('/', ContactController.getAllContactInfo);
router.get('/type/:type', ContactController.getContactByType);
router.get('/primary', ContactController.getPrimaryContact);

module.exports = router;
