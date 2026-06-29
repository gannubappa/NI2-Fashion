import type { CollectionFeature, ProductCard, ProductCategory, Testimonial } from "@/types/catalog";

export const categories: ProductCategory[] = [
  {
    title: "Designer Sarees",
    slug: "designer-sarees",
    description: "Hand-embroidered drapes in silk, organza, tissue, and chiffon.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
    itemCount: 186
  },
  {
    title: "Lehengas",
    slug: "lehengas",
    description: "Statement lehengas for sangeet, reception, and wedding rituals.",
    image: "https://images.unsplash.com/photo-1616313253719-c46514cddee1?auto=format&fit=crop&w=900&q=85",
    itemCount: 142
  },
  {
    title: "Suit Sets",
    slug: "suit-sets",
    description: "Elevated salwar, sharara, and straight-cut ensembles.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85",
    itemCount: 211
  },
  {
    title: "Anarkali",
    slug: "anarkali",
    description: "Graceful floor-length silhouettes with artisanal detailing.",
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=85",
    itemCount: 96
  },
  {
    title: "Gowns",
    slug: "gowns",
    description: "Modern occasion gowns finished with Indian craft techniques.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
    itemCount: 73
  },
  {
    title: "Accessories",
    slug: "accessories",
    description: "Potlis, belts, jewellery, and finishing accents for every look.",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=85",
    itemCount: 124
  }
];

export const heroSlides: CollectionFeature[] = [
  {
    eyebrow: "The Bridal Atelier",
    title: "Crafted for vows, rituals, and the room you will never forget",
    description:
      "Zardozi lehengas, heirloom sarees, and reception gowns tailored for modern Indian weddings.",
    href: "/collections/bridal",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=88"
  },
  {
    eyebrow: "Festive 2026",
    title: "A luminous edit for celebrations that begin before sunset",
    description:
      "Rich jewel tones, mirror work, tissue silks, and easy silhouettes for festive hosting.",
    href: "/collections/festive",
    image: "https://images.unsplash.com/photo-1601482438629-346a273776af?auto=format&fit=crop&w=1800&q=88"
  },
  {
    eyebrow: "Designer Collection",
    title: "Limited pieces from NI2 studio artisans and guest designers",
    description:
      "Small-batch occasionwear designed with couture finishes and ready-to-style separates.",
    href: "/collections/designer",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1800&q=88"
  }
];

export const featuredCollections: CollectionFeature[] = [
  {
    eyebrow: "Wedding Banner",
    title: "Sangeet to Reception",
    description: "Lehengas, gowns, and cape sets designed for movement, light, and camera-ready detail.",
    href: "/collections/wedding",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85"
  },
  {
    eyebrow: "Festival Banner",
    title: "Diwali, Eid, and Family Gatherings",
    description: "Embroidered kurta sets, silk sarees, and festive layers with rich color stories.",
    href: "/collections/festive",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85"
  },
  {
    eyebrow: "Designer Collection Banner",
    title: "The NI2 Signature Edit",
    description: "Exclusive pieces anchored in Indian craft and refined for global wardrobes.",
    href: "/collections/signature",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
  }
];

export const products: ProductCard[] = [
  {
    id: "NI2-LH-2401",
    name: "Meher Banarasi Silk Lehenga",
    category: "Lehengas",
    price: 68900,
    originalPrice: 74900,
    rating: 4.9,
    reviewCount: 42,
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?auto=format&fit=crop&w=900&q=85",
    colors: ["#8d153a", "#c79a3b", "#12376f"],
    badge: "Best Seller"
  },
  {
    id: "NI2-SA-1830",
    name: "Ruhani Tissue Organza Saree",
    category: "Designer Sarees",
    price: 24800,
    rating: 4.8,
    reviewCount: 31,
    image: "https://images.unsplash.com/photo-1610030469668-8e9f5d4a9330?auto=format&fit=crop&w=900&q=85",
    colors: ["#f6d7b0", "#fffaf0", "#c79a3b"],
    badge: "New Arrival"
  },
  {
    id: "NI2-AK-0912",
    name: "Noor Velvet Anarkali Set",
    category: "Anarkali",
    price: 32900,
    rating: 4.7,
    reviewCount: 28,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=85",
    colors: ["#2b124c", "#0b2a66", "#111827"],
    badge: "Trending"
  },
  {
    id: "NI2-KU-1188",
    name: "Aabha Chanderi Kurta Set",
    category: "Kurta Sets",
    price: 16900,
    rating: 4.8,
    reviewCount: 57,
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=900&q=85",
    colors: ["#f7e7ce", "#4c1d6f", "#c79a3b"]
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Rhea Malhotra",
    city: "Delhi",
    occasion: "Wedding Reception",
    quote:
      "The fit consultation made the lehenga feel custom. The embroidery looked regal without feeling heavy."
  },
  {
    name: "Ananya Shah",
    city: "Ahmedabad",
    occasion: "Festive Hosting",
    quote:
      "My organza saree arrived beautifully packed and the blouse alteration was handled with real care."
  },
  {
    name: "Meera Iyer",
    city: "Bengaluru",
    occasion: "Engagement",
    quote:
      "NI2 understood the balance I wanted: traditional for family, clean and modern for me."
  }
];
