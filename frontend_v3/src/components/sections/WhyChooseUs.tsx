"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShieldCheck, Headphones, Map } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      title: 'Best Price Guarantee',
      desc: 'We offer premium travel experiences at competitive corporate rates.',
      icon: <DollarSign className="text-accent" size={32} />,
      size: 'md:col-span-2'
    },
    {
      title: 'Trusted Guides',
      desc: 'Expert multilingual guides with local heritage knowledge.',
      icon: <Map className="text-highlight" size={32} />,
      size: 'md:col-span-1'
    },
    {
      title: '24/7 VIP Support',
      desc: 'Dedicated concierge service for seamless travel management.',
      icon: <Headphones className="text-emerald-400" size={32} />,
      size: 'md:col-span-1'
    },
    {
      title: 'Custom Packages',
      desc: 'Tailor-made itineraries designed for high-performance travelers.',
      icon: <ShieldCheck className="text-purple-400" size={32} />,
      size: 'md:col-span-2'
    }
  ];

  return (
    <section className="py-24 px-6 bg-primary/20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16">
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">
            Why Choose UMA
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter uppercase italic leading-[0.9]">
            Excellence in <br /> <span className="text-outline text-glow">Engineering</span> <span className="text-accent not-italic">Travel.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-10 rounded-[40px] bg-primary/40 border border-border-premium flex flex-col gap-6 group hover:bg-accent/5 hover:border-accent/20 transition-all ${benefit.size}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                {benefit.icon}
              </div>
              <div>
                <h3 className="text-2xl font-heading font-black tracking-tighter uppercase italic mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
