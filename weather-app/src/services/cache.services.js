const cache = {};
const CACHE_DURATION = 10 * 60 * 1000; 

const getCachedWeather = (city) => {
  const cachedData = cache[city];

  if (!cachedData) return null;

  const isExpired = Date.now() - cachedData.timestamp > CACHE_DURATION;

  if (isExpired) {
    delete cache[city];
    return null;
  }

  return cachedData.data;
};

const setCachedWeather = (city, data) => {
  cache[city] = {
    data,
    timestamp: Date.now()
  };
};

module.exports = { getCachedWeather, setCachedWeather };
