const express = require('express')
const router = express.Router()
const upload = require('../middleware/upload')
const productController = require('../controllers/productController')

router.get('/', productController.getAllProducts)
router.get('/:id', productController.getProductById)
router.post('/', upload.array('images', 4), productController.createProduct)
router.put('/:id', upload.array('images', 4), productController.updateProduct)
router.delete('/:id', productController.deleteProduct)

module.exports = router
