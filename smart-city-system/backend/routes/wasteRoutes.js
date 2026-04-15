const express = require('express');
const router = express.Router();
const wasteController = require('../controllers/wasteController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, wasteController.getAllWasteData);
router.post('/', authMiddleware, wasteController.addWasteData);

module.exports = router;
