const mongoose = require('mongoose');

const qrCodeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  type: {
    type: String,
    enum: ['url', 'text', 'wifi'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  qrDataUrl: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
}, { timestamps: true });

qrCodeSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('QRCode', qrCodeSchema);
