export interface HeroBanner {
  image: string;
  title: string;
  subtitle: string;
  ctaLink: string;
  ctaText: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface ProductSummary {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const heroBanner: HeroBanner = {
  // Reliable Unsplash image URL
  image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1350&q=80",
  title: "Welcome to Our Store",
  subtitle: "Find the best products curated just for you.",
  ctaLink: "/categories",
  ctaText: "Shop Now",
};

export const categories: Category[] = [
  {
    id: "1",
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    name: "Furniture",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1521334884684-7bef0037f90f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    name: "Books",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "5",
    name: "Sports",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "6",
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
  },
];

export const featuredProducts = [
  {
    id: 1,
    name: "Smartphone Pro",
    description: "A high-end smartphone with stunning features.",
    price: 999.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    description: "Experience the freedom of wireless sound.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Gaming Console",
    description: "Next-generation console for immersive gameplay.",
    price: 499.99,
    image: "https://images.unsplash.com/photo-1580234797602-22c37b2a6230?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z2FtaW5nJTIwY29uc29sZXxlbnwwfHwwfHx8MA%3D%3D"
  },
];

export const bestSellers = [
  {
    id: 4,
    name: "Classic Watch",
    description: "Timeless style meets modern precision.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Leather Jacket",
    description: "Premium leather for a bold look.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGVhdGhlciUyMGphY2tldHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 6,
    name: "Espresso Machine",
    description: "Brew cafe-quality coffee at home.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  },
];
