"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { blogService } from '@/lib/api';
import { BlogPost } from '@/types';
import { motion } from 'framer-motion';

const BlogPreview = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await blogService.getAll();
        setPosts(data.slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading || posts.length === 0) return null;

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">
              Travel Chronicles
            </span>
            <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter uppercase italic leading-[0.9]">
              Latest <span className="text-accent not-italic">Stories.</span>
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-black uppercase italic tracking-widest flex items-center gap-2 group text-muted hover:text-foreground transition-colors">
            Read Our Blog
            <span className="w-12 h-[2px] bg-muted group-hover:bg-accent group-hover:w-16 transition-all" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] rounded-[40px] overflow-hidden mb-6">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="px-3 py-1 bg-accent text-primary text-[10px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">
                    {post.category}
                  </span>
                  <h3 className="text-2xl font-heading font-black tracking-tighter uppercase italic text-white line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
