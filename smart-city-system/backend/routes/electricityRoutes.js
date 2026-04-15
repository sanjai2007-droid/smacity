const express = require('express');
const router = express.Router();
const electricityController = require('../controllers/electricityController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, electricityController.getAllElectricityData);
router.post('/', authMiddleware, electricityController.addElectricityData);

module.exports = router;
