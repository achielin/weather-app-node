const Favorite = require('../models/favorite.model')

// Add a favorite city
const addFavorite = async (req, res) => {
  try {
    const { city } = req.body
    const favorite = new Favorite({
      user: req.user.id,  // comes from JWT middleware
      city
    })
    await favorite.save()
    res.status(201).json({ success: true, data: favorite })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

// Get all favorite cities of a user
const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id })
    res.status(200).json({ success: true, data: favorites })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

module.exports = { addFavorite, getFavorites }
