const express = require('express');
const Label = require('../models/Label');
const Item = require('../models/Item');

const router = express.Router();

// create a label for an item
router.post('/', async (req, res) => {
  try {
    const { itemId, value, rationale } = req.body;

    if (!itemId || !value) {
      return res.status(400).json({ ok: false, error: 'itemId and value are required' });
    }

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ ok: false, error: 'Item not found' });
    }

    const label = await Label.create({
      itemId,
      value,
      rationale: rationale || '',
      userId: null, // until we add auth
      type: 'human',
    });

    const goldLabel = item.gold?.label || null;
    const correct =
      goldLabel == null ? null : String(goldLabel) === String(value);

    res.json({
      ok: true,
      labelId: label._id,
      correct,
      gold: goldLabel,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;