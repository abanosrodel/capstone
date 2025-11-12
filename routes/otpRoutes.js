const express = require('express');
const router = express.Router();
const { sendOTP, verifyOTP, resendOTP } = require('../controllers/otpController');

// Send OTP for email verification
router.post('/send-otp', sendOTP);

// Verify OTP and complete registration
router.post('/verify-otp', verifyOTP);

// Resend OTP
router.post('/resend-otp', resendOTP);

module.exports = router;
