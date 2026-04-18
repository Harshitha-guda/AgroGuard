const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const upload = require('../middleware/multerConfig');

router.post('/register', (req, res, next) => {
    upload.single('certificate')(req, res, function (err) {
        if (err) {
            return res.status(400).json({ message: err.message || err });
        }
        next();
    });
}, registerUser);

router.post('/login', loginUser);

module.exports = router;
