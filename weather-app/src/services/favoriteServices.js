const Favorite = require('../models/Favorite');

const addFavorite = async (city) => {
  const exists = await Favorite.findOne({ city });
  if (!exists) {
    await Favorite.create({ city });
  }
  return Favorite.find();
};

const getFavorites = async () => Favorite.find();

module.exports = { addFavorite, getFavorites };
