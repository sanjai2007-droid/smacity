const express = require('express');
const router = express.Router();
const trafficController = require('../controllers/trafficController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, trafficController.getAllTrafficData);
router.post('/', authMiddleware, trafficController.addTrafficData);

module.exports = router;
