"use client";

import React from 'react';
import Image from 'next/image';
import { Clock, MapPin, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface TourCardProps {
  tour: {
    _id: string;
    title: string;
    destination: string;
    price: number;
    duration: string;
    images: string[];
    rating: number;
  };
}

const TourCard = ({ tour }: TourCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-primary/20 backdrop-blur-xl border border-border-premium rounded-[32px] overflow-hidden hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-[280px] w-full overflow-hidden">
        <Image 
          src={tour.images[0] || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop'} 
          alt={tour.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60" />
        
        {/* Price Badge */}
        <div className="absolute top-6 right-6 px-4 py-2 bg-accent/90 backdrop-blur-md rounded-2xl text-primary font-black shadow-lg">
          ${tour.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 bg-white/5 border border-white/5 px-3 py-1 rounded-full">
            <Star size={14} className="text-highlight fill-highlight" />
            <span className="text-xs font-bold">{tour.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-muted">
            <MapPin size={14} />
            <span className="text-xs font-bold uppercase tracking-wider">{tour.destination}</span>
          </div>
        </div>

        <h3 className="text-2xl font-heading font-black tracking-tighter uppercase italic mb-4 leading-tight group-hover:text-accent transition-colors">
          {tour.title}
        </h3>

        <div className="flex items-center justify-between pt-6 border-t border-border-premium">
          <div className="flex items-center gap-2 text-muted">
            <Clock size={16} />
            <span className="text-sm font-bold uppercase tracking-widest">{tour.duration}</span>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TourCard;
