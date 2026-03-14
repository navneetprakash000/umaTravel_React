const mongoose = require('mongoose');
const dotenv = require('dotenv');
const TourPackage = require('../models/TourPackage');
const BlogPost = require('../models/BlogPost');
const User = require('../models/User');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing
    await TourPackage.deleteMany({});
    await BlogPost.deleteMany({});
    await User.deleteMany({ role: 'admin' });

    // Seed Admin
    const admin = new User({
      username: 'admin',
      email: 'admin@umatravel.com',
      password: 'admin@123',
      role: 'admin'
    });
    await admin.save();
    console.log('Admin user seeded.');

    // Seed Tour Packages
    const tours = [
      {
        title: 'Dubai Luxury Oasis',
        destination: 'Dubai, UAE',
        description: 'Experience the glitz and glamour of Dubai with our all-inclusive luxury tour.',
        price: 1299,
        duration: '5 Days, 4 Nights',
        itinerary: [
          { day: 1, title: 'Arrival & Burj Khalifa', activities: 'Pick up from airport, check-in to 5-star hotel, evening visit to Burj Khalifa.' },
          { day: 2, title: 'Desert Safari', activities: 'Morning at leisure, afternoon 4x4 desert safari with BBQ dinner.' }
        ],
        images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop'],
        includedServices: ['Airport Transfer', 'Luxury Hotel', 'Daily Breakfast'],
        rating: 5,
        isFeatured: true
      },
      {
        title: 'Swiss Alps Expedition',
        destination: 'Interlaken, Switzerland',
        description: 'Breathtaking views and alpine adventures await in the heart of Switzerland.',
        price: 2499,
        duration: '7 Days, 6 Nights',
        itinerary: [
          { day: 1, title: 'Arrival in Zurich', activities: 'Train transfer to Interlaken, lake cruise.' }
        ],
        images: ['https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=2070&auto=format&fit=crop'],
        includedServices: ['Swiss Travel Pass', 'Mountain Excursions'],
        rating: 4.9,
        isFeatured: true
      }
    ];
    await TourPackage.insertMany(tours);
    console.log('Tour packages seeded.');

    // Seed Blog Posts
    const posts = [
      {
        title: 'Top 10 Hidden Gems in Europe',
        slug: 'hidden-gems-europe',
        content: 'Europe is full of surprises beyond the major capitals...',
        featuredImage: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2070&auto=format&fit=crop',
        author: 'Sarah Wanderer',
        tags: ['Europe', 'Hidden Gems', 'Travel Guide'],
        category: 'Travel Tips',
        readingTime: '5 min'
      }
    ];
    await BlogPost.insertMany(posts);
    console.log('Blog posts seeded.');

    console.log('Seeding completed successfully!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedData();
