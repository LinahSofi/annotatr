const express = require('express');
const Item = require('../models/Item');

const router = express.Router();

// Simple seed route for development ONLY
router.post('/seed', async (req, res) => {
  try {
    const count = await Item.countDocuments();
    if (count > 0) {
      return res.json({ ok: true, message: 'Items already seeded', count });
    }

    await Item.insertMany([
      {
        taskType: 'sentiment',
        payload: { text: 'I absolutely loved this product.' },
        gold: { label: 'pos' },
        meta: { lang: 'en', source: 'seed' },
      },
      {
        taskType: 'sentiment',
        payload: { text: 'It was okay, nothing special.' },
        gold: { label: 'neu' },
        meta: { lang: 'en', source: 'seed' },
      },
      {
        taskType: 'sentiment',
        payload: { text: 'This was a terrible experience.' },
        gold: { label: 'neg' },
        meta: { lang: 'en', source: 'seed' },
      },
      {
        taskType: 'toxicity',
        payload: { text: 'You are awful.' },
        gold: { label: 'toxic' },
        meta: { lang: 'en', source: 'seed' },
      },
      {
        taskType: 'toxicity',
        payload: { text: 'Hope you have a nice day!' },
        gold: { label: 'not_toxic' },
        meta: { lang: 'en', source: 'seed' },
      },
    ]);

    const newCount = await Item.countDocuments();
    res.json({ ok: true, message: 'Seeded items', count: newCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Quick debug route to see count
router.get('/count', async (req, res) => {
  try {
    const count = await Item.countDocuments();
    res.json({ ok: true, count });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Get any one item (for now just first one)
router.get('/any', async (req, res) => {
  try {
    const item = await Item.findOne().sort({ createdAt: 1 });
    if (!item) {
      return res.status(404).json({ ok: false, error: 'No items found' });
    }
    res.json({ ok: true, item });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;