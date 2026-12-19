const express = require('express')
const { uploadBanners } = require('../services/upload')
const controllerProductsBanners = require('../controllers/banners')
const router = express.Router()

router.post('/banner', uploadBanners.array('images', 1), controllerProductsBanners.create)

module.exports = router