const SearchHistory = require('../models/SearchHistory');

const addToHistory = async (city) => {
  await SearchHistory.create({ city });
};

const getHistory = async () =>
  SearchHistory.find().sort({ searchedAt: -1 }).limit(10);

module.exports = { addToHistory, getHistory };
