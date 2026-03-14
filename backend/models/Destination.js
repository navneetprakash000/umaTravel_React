const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  badge: { type: String },
  isInstant: { type: Boolean, default: false },
  category: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Destination', destinationSchema);
