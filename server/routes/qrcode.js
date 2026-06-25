const express = require('express');
const QRCode = require('qrcode');
const QRCodeModel = require('../models/QRCode');
const { protect } = require('../middleware/auth');

const router = express.Router();

// POST /api/qrcodes — Generate and save
router.post('/', protect, async (req, res) => {
  try {
    const { type, content, label } = req.body;

    if (!type || !content) {
      return res.status(400).json({ message: 'Type and content are required' });
    }

    let qrContent = content;

    // Format WiFi string
    if (type === 'wifi') {
      const { ssid, password, encryption } = JSON.parse(content);
      qrContent = `WIFI:T:${encryption || 'WPA'};S:${ssid};P:${password || ''};;`;
    }

    const qrDataUrl = await QRCode.toDataURL(qrContent, {
      width: 400,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' },
    });

    const qrCode = await QRCodeModel.create({
      user: req.user._id,
      type,
      content,
      qrDataUrl,
      label: label || '',
    });

    res.status(201).json(qrCode);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/qrcodes — Get all for user
router.get('/', protect, async (req, res) => {
  try {
    const qrCodes = await QRCodeModel.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json(qrCodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/qrcodes/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const qrCode = await QRCodeModel.findById(req.params.id);

    if (!qrCode) {
      return res.status(404).json({ message: 'QR code not found' });
    }

    if (qrCode.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await qrCode.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
