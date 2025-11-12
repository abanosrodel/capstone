const express = require('express');
const router = express.Router();
const ChatController = require('../controllers/chatController');
const authenticate = require('../middleware/auth');
const upload = require('../middleware/upload'); // Import the upload middleware

// For regular user
router.get('/messages', authenticate, ChatController.getMessages);
router.post('/messages', authenticate, upload.single('image'), ChatController.sendMessage); // Added multer middleware

// Admin-specific
router.get('/admin/messages', authenticate, ChatController.getAllMessages); // get all messages from all users
router.post('/admin/messages/:userId/reply', authenticate, upload.single('image'), ChatController.replyToUser); // Added multer middleware
router.put('/admin/messages/:userId/read', authenticate, ChatController.markMessagesAsRead); // NEW: mark all messages from a user as read

module.exports = router;