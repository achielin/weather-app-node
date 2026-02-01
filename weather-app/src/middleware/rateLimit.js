const rateLimit = require('express-rate-limit');

const weatherRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, 
  max: 30, 
  message: {
    success: false,
    message: 'Too many requests. Please try again later.'
  }
});

module.exports = { weatherRateLimiter };
