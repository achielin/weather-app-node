const express = require('express')
const router = express.Router()

const {getWeatherByCity} = require('../controllers/weather.controller')
const { weatherRateLimiter } = require('../middleware/rateLimit')




router.get('/weather/:city',getWeatherByCity,weatherRateLimiter)

module.exports = router