const express = require('express');
const router  = express.Router();
const { submitContact, getContacts } = require('../controllers/portfolioController');
router.post('/', submitContact);
router.get('/',  getContacts);   // admin use
module.exports = router;
