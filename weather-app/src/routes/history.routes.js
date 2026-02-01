const express = require('express');
const router = express.Router();
const { getHistory } = require('../services/history.services');

router.get('/history', async (req, res, next) => {
  try {
    const history = await getHistory();
    res.status(200).json({ success: true, history });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
