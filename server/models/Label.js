const { Schema, model, Types } = require('mongoose');

const LabelSchema = new Schema(
  {
    itemId: {
      type: Types.ObjectId,
      ref: 'Item',
      required: true,
    },
    userId: {
      type: Types.ObjectId,
      ref: 'User', // we’ll add User later
      default: null,
    },
    type: {
      type: String,
      enum: ['human', 'model'],
      default: 'human',
    },
    value: {
      type: String,
      required: true,
    },
    rationale: String,
  },
  { timestamps: true }
);

module.exports = model('Label', LabelSchema);