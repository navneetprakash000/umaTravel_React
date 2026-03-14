const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  featuredImage: { type: String, required: true },
  author: { type: String, required: true },
  publishDate: { type: Date, default: Date.now },
  tags: [{ type: String }],
  category: { type: String },
  readingTime: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('BlogPost', blogPostSchema);
