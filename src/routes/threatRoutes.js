const express = require('express');
const router = express.Router();
const threatController = require('../controllers/threatController');
const verifyToken = require('../middleware/authMiddleware');

router.get('/', verifyToken, threatController.getThreats);
router.get('/:id', verifyToken, threatController.getThreat);
router.post('/', verifyToken, threatController.createThreat);
router.patch('/:id/status', verifyToken, threatController.updateStatus);

module.exports = router;