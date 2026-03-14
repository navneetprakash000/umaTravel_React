"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { tourService } from '@/lib/api';
import TourCard from '../ui/TourCard';
import { Tour } from '@/types';

const FeaturedTours = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const { data } = await tourService.getAll();
        setTours(data.slice(0, 6));
      } catch (error) {
        console.error("Failed to fetch tours:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTours();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-[450px] rounded-[32px] bg-primary/20 border border-border-premium animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      {tours.map((tour) => (
        <TourCard key={tour._id} tour={tour} />
      ))}
    </motion.div>
  );
};

export default FeaturedTours;
