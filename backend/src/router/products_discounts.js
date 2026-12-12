const express = require('express')
const controllerProductsDiscounts = require('../controllers/products_discounts')
const router = express.Router()

router.post('/discount/product', controllerProductsDiscounts.create)
router.put('/discount/product/:id', controllerProductsDiscounts.update)

module.exports = router