const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../data/items.json');

let statsCache = null;

function calculateStats(items) {
  return {
    total: items.length,
    averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
  };
}

function watchDataFile() {
  try {
    if (fs.existsSync(DATA_PATH)) {
      fs.watch(DATA_PATH, (eventType) => {
        if (eventType === 'change') {
          statsCache = null;
        }
      });
    } else {
      console.warn('Data file not found for watcher:', DATA_PATH);
    }
  } catch (err) {
    console.error('Error setting file watcher:', err);
  }
}

watchDataFile();

router.get('/', (req, res, next) => {
  if (statsCache) {
    return res.json(statsCache);
  }

  fs.readFile(DATA_PATH, (err, raw) => {
    if (err) return next(err);

    try {
      const items = JSON.parse(raw);
      statsCache = calculateStats(items);
      res.json(statsCache);
    } catch (e) {
      next(e);
    }
  });
});

module.exports = router;

