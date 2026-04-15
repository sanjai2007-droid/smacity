const express = require('express');
const router = express.Router();
const waterController = require('../controllers/waterController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, waterController.getAllWaterData);
router.post('/', authMiddleware, waterController.addWaterData);

module.exports = router;
