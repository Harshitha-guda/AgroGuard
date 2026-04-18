const express = require('express');
const router = express.Router();
const { createClaim, getFarmerClaims } = require('../controllers/claimController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/multerConfig');

router.post('/report', protect, upload.single('damageImage'), createClaim);
router.get('/my-claims', protect, getFarmerClaims);

module.exports = router;
