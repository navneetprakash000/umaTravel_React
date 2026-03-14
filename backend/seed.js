const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Destination = require('./models/Destination');
const Service = require('./models/Service');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const destinations = [
  {
    title: "Abu Rawi Expedition",
    description: "A hidden gem in the heart of history. Experience ancient wonders with our premium guided tour.",
    price: 1250,
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&q=80",
    badge: "Special Offer",
    isInstant: true,
    category: "Special"
  },
  {
    title: "Paris Getaway",
    description: "Experience the romance, culture, and iconic sights of Paris in pure luxury.",
    price: 2899,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
    badge: "City of Lights",
    isInstant: false,
    category: "Europe"
  },
  {
    title: "London Heritage",
    description: "A majestic journey through royal palaces, historic streets, and modern British elegance.",
    price: 3200,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80",
    badge: "Historic Elegance",
    isInstant: true,
    category: "Europe"
  },
  {
    title: "Dubai Luxury",
    description: "Explore towering skyscrapers, high-end shopping, and luxurious desert retreats.",
    price: 1450,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
    badge: "Modern Oasis",
    isInstant: false,
    category: "Middle East"
  }
];

const services = [
  {
    title: "Flight Tickets",
    description: "Book your flight tickets seamlessly with our reliable service.",
    icon: "✈️"
  },
  {
    title: "Train Tickets",
    description: "Plan your journey effortlessly. We provide quick, secure, and affordable ticketing options.",
    icon: "🚆"
  },
  {
    title: "Hotel Booking",
    description: "Book your perfect stay with our hassle-free hotel reservation service.",
    icon: "🏨"
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    console.log('Connecting to:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await Destination.deleteMany({});
    await Destination.insertMany(destinations);
    console.log('Destinations seeded!');

    await Service.deleteMany({});
    await Service.insertMany(services);
    console.log('Services seeded!');

    mongoose.connection.close();
    console.log('Seeding complete, connection closed.');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
};

seedDB();
