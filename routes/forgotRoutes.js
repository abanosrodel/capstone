// routes/forgotPassword.js
const express = require('express');
const router = express.Router();
const ForgotController = require('../controllers/ForgotController');

router.post('/forgot-password', ForgotController.sendResetLink);
router.post('/reset-password', ForgotController.resetPassword);

module.exports = router;
