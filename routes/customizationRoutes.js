const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createCustomizationRequest,
  getUserCustomizationRequests,
  getAllCustomizationRequests,
  getCustomizationRequest,
  updateCustomizationRequestStatus,
  updateCustomizationPrice,
  getCustomizationMessages,
  addCustomizationMessage,
  createCustomizationOrder,
  upload
} = require('../controllers/customizationController');

// Create customization request
router.post('/customization-requests', auth, upload.array('images', 5), createCustomizationRequest);

// Get user's customization requests
router.get('/customization-requests/my-requests', auth, getUserCustomizationRequests);

// Get all customization requests (admin only)
router.get('/customization-requests', auth, getAllCustomizationRequests);

// Get single customization request
router.get('/customization-requests/:id', auth, getCustomizationRequest);

// Update customization request status (admin only)
router.put('/customization-requests/:id/status', auth, updateCustomizationRequestStatus);

// Update customization request price (real-time)
router.put('/customization-requests/:id/price', auth, updateCustomizationPrice);

// Get messages for customization request
router.get('/customization-requests/:id/messages', auth, getCustomizationMessages);

// Add message to customization request
router.post('/customization-requests/:id/messages', auth, addCustomizationMessage);

// Create order from customization request
router.get('/customization-requests/:customizationId/order', auth, createCustomizationOrder);

module.exports = router;
