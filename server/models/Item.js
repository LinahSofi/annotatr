const { Schema, model } = require('mongoose');

const ItemSchema = new Schema(
  {
    taskType: {
      type: String,
      enum: ['sentiment', 'toxicity', 'translationQA', 'promptCraft'],
      required: true,
    },
    payload: {
      text: String,        // for sentiment/toxicity
      srcText: String,     // for translation source
      tgtText: String,     // for translation target
      instruction: String, // for promptCraft later
    },
    gold: {
      label: String,       // e.g. 'pos' | 'neu' | 'neg' | 'toxic' | 'not_toxic'
      rationale: String,
      score: Number,       // optional numeric score if needed later
    },
    meta: {
      source: String,      // e.g., 'reddit', 'twitter', 'custom'
      lang: String,        // e.g., 'en', 'ar'
    },
  },
  { timestamps: true }
);

module.exports = model('Item', ItemSchema);