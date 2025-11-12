const express = require('express');
const router = express.Router();
const {
  getAllProductSizes,
  createProductSize,
  updateProductSize,
  deleteProductSize,
  getAllProductSizesById,
  getSizesByProductId,
} = require('../controllers/productSizeController');

router.get('/', getAllProductSizes);

router.get('/product/:product_id', getSizesByProductId);

router.get('/:id', getAllProductSizesById); // Get by specific product_size ID
router.post('/', createProductSize);
router.put('/:id', updateProductSize);
router.delete('/:id', deleteProductSize);

module.exports = router;
