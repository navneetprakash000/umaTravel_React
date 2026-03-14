"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with parallax-like overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506929113614-bb964391513a?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/60 to-primary" />
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              EXPLORE THE NEW WORLD
            </span>
            <h1 className="text-6xl md:text-8xl font-heading font-black leading-[0.9] mb-8 tracking-tighter uppercase italic">
              Experience <br /> 
              <span className="text-outline text-glow">The Unseen</span> <br />
              <span className="text-accent not-italic">With UMA.</span>
            </h1>
            <p className="text-xl text-muted max-w-2xl mb-12 leading-relaxed">
              Unlock extraordinary travel experiences with premium tour packages, 
              expert global guides, and 24/7 dedicated support.
            </p>
          </motion.div>

          {/* Search Bar - Bento Style */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-primary/40 backdrop-blur-2xl border border-border-premium p-4 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center gap-4"
          >
            <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/5">
                <MapPin className="text-accent" size={20} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted uppercase">Location</span>
                  <input type="text" placeholder="Where to go?" className="bg-transparent border-none outline-none font-bold text-sm w-full" />
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/5">
                <Calendar className="text-highlight" size={20} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted uppercase">Travel Date</span>
                  <input type="text" placeholder="Select date" className="bg-transparent border-none outline-none font-bold text-sm w-full" />
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/5">
                <Users className="text-emerald-400" size={20} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-muted uppercase">Travelers</span>
                  <input type="text" placeholder="How many?" className="bg-transparent border-none outline-none font-bold text-sm w-full" />
                </div>
              </div>
            </div>
            <button className="w-full md:w-auto px-10 py-5 bg-accent text-primary rounded-2xl font-black uppercase italic tracking-wider hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-accent/20 flex items-center justify-center gap-2">
              <Search size={20} />
              Book Trip
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
