const express = require('express');
const router = express.Router();
const TourPackage = require('../models/TourPackage');
const { isAdmin } = require('./auth');

// Get all tours
router.get('/', async (req, res) => {
  try {
    const tours = await TourPackage.find();
    res.json(tours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single tour
router.get('/:id', async (req, res) => {
  try {
    const tour = await TourPackage.findById(req.params.id);
    if (!tour) return res.status(404).json({ message: 'Tour not found' });
    res.json(tour);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create tour (Admin only)
router.post('/', isAdmin, async (req, res) => {
  const tour = new TourPackage(req.body);
  try {
    const newTour = await tour.save();
    res.status(201).json(newTour);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update tour (Admin only)
router.patch('/:id', isAdmin, async (req, res) => {
  try {
    const updatedTour = await TourPackage.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTour);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete tour (Admin only)
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    await TourPackage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tour deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
