const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  package: { type: mongoose.Schema.Types.ObjectId, ref: 'TourPackage', required: true },
  travelDate: { type: Date, required: true },
  numberOfPeople: { type: Number, required: true, default: 1 },
  message: { type: String },
  bookingStatus: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled'], 
    default: 'pending' 
  },
  totalPrice: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
