const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const isAuthenticated = require('../middleware/auth');

// GET all users (optional for admin maybe)
router.get('/', userController.getUsers);

// Get current logged-in user's profile
router.get('/me', isAuthenticated, userController.fetchUserProfile);

// Update current logged-in user's profile
router.put('/me', isAuthenticated, userController.updateUserProfile);

// Restrict a user
router.patch('/:id/restrict', isAuthenticated, userController.restrictUser);

module.exports = router;
