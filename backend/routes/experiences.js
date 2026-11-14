const express = require('express');
const router  = express.Router();
const { getExperiences } = require('../controllers/portfolioController');
router.get('/', getExperiences);
module.exports = router;
