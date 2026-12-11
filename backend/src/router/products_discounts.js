const express = require('express')
const controllerProductsDiscounts = require('../controllers/products_discounts')
const router = express.Router()

router.post('/discount/product', controllerProductsDiscounts.create)

module.exports = router