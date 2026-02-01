const express = require('express')
const router = express.Router()

const {addFavorite,getFavorite}= require('../services/favoriteServices')

router.post('/favorites/:city',(req ,res)=>{
    const city = req.params.city
    const updatedFavorites = addFavorite(city)
    res.status(200).json({success:true,favorites:updatedFavorites})
})

router.get('/favorites',(req,res)=>{
    res.status(200).json({success:true,favorites: getFavorites()})
})

module.exports = router