const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  activities: { type: String, required: true }
});

const tourPackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  destination: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: String, required: true }, // e.g. "4 Days, 3 Nights"
  itinerary: [itinerarySchema],
  images: [{ type: String }],
  includedServices: [{ type: String }],
  excludedServices: [{ type: String }],
  rating: { type: Number, default: 5 },
  isFeatured: { type: Boolean, default: false },
  category: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('TourPackage', tourPackageSchema);
