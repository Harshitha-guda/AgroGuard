const express = require('express');
const router = express.Router();
const { getAllClaims, getClaimById, updateClaimStatus } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/claims', protect, admin, getAllClaims);
router.get('/claims/:id', protect, admin, getClaimById);
router.put('/claims/:id/status', protect, admin, updateClaimStatus);

module.exports = router;
