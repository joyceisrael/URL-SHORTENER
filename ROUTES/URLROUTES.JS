const express= require('express')
const router= express.Router()
const {createShortUrl,redirectUrl}= require('../controlers/urlcontrolers')    

router.post('/shorten',createShortUrl)
router.get('/:code',redirectUrl)

module.exports= router
