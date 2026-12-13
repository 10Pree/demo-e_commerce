const express = require('express')
const controllerProductsDiscounts = require('../controllers/products_discounts')
const router = express.Router()

router.post('/discount/product', controllerProductsDiscounts.create)
router.get('/discount/product/', controllerProductsDiscounts.gets)
router.get('/discount/product/:id', controllerProductsDiscounts.getId)

module.exports = router