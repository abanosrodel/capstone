const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

const {
  createNewOrder,
  getOrders,
  getUserOrders,
  updateOrderStatus
} = require('../controllers/orderController');

router.post('/orders', auth, upload.single('proof_of_payment'), createNewOrder);

router.get('/orders', getOrders); 

router.get('/orders/my-orders', auth, getUserOrders);

router.put('/orders/:orderId/status', updateOrderStatus);

module.exports = router;
