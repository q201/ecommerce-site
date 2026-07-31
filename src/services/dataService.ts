import { products, Product } from '../data/statusData';

export const fetchProducts = async (): Promise<Product[]> => {
  // Simulate async fetch with a promise
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500);
  });
};
