export interface Tour {
  _id: string;
  title: string;
  destination: string;
  description: string;
  price: number;
  duration: string;
  images: string[];
  rating: number;
  isFeatured?: boolean;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  author: string;
  publishDate: string;
  tags: string[];
  category: string;
  readingTime: string;
}
