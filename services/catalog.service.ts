import { categories, products } from "@/data/catalog";

export const catalogService = {
  getFeaturedProducts() {
    return products;
  },
  getCategories() {
    return categories;
  }
};
