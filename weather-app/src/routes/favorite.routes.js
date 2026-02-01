const express = require('express')
const router = express.Router()
const authenticate = require('../middleware/auth.middleware')
const { addFavorite, getFavorites } = require('../controllers/favorite.controller')

// Protected routes
router.post('/', authenticate, addFavorite)
router.get('/', authenticate, getFavorites)

module.exports = router
