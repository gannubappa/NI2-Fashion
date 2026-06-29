export type ProductCategory = {
  title: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
};

export type CollectionFeature = {
  title: string;
  eyebrow: string;
  description: string;
  href: string;
  image: string;
};

export type ProductCard = {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  colors: string[];
  badge?: string;
};

export type Testimonial = {
  name: string;
  city: string;
  quote: string;
  occasion: string;
};
