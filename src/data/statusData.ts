export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId?: number;
  subcategoryId?: number;
  features?: string[];
  specifications?: { [key: string]: string };
  brand?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Chair",
    description: "A comfortable chair.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&auto=format&fit=crop&q=60",
    categoryId: 2,
    subcategoryId: 201,
  },
  {
    id: 2,
    name: "Lamp",
    description: "A stylish lamp.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=60",
    categoryId: 1,
    subcategoryId: 101,
  },
  {
    id: 3,
    name: "iPhone 15",
    description: "Latest iPhone.",
    price: 1199.99,
    image: "https://images.unsplash.com/photo-1545052652-c3e6b05da45d?w=600&auto=format&fit=crop&q=60",
    categoryId: 1,
    subcategoryId: 101,
  },
  {
    id: 4,
    name: "Smartphone Pro",
    description: "A high-end smartphone with stunning features.",
    price: 999.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    categoryId: 1,
    subcategoryId: 101,
  },
  {
    id: 5,
    name: "Wireless Headphones",
    description: "Experience the freedom of wireless sound.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
    categoryId: 1,
    subcategoryId: 101,
  },
  {
    id: 6,
    name: "Gaming Console",
    description: "Next-generation console for immersive gameplay.",
    price: 499.99,
    image: "https://images.unsplash.com/photo-1580234797602-22c37b2a6230?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z2FtaW5nJTIwY29uc29sZXxlbnwwfHwwfHx8MA%3D%3D",
    categoryId: 1,
    subcategoryId: 101,
  },
  {
    id: 7,
    name: "Classic Watch",
    description: "Timeless style meets modern precision.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    categoryId: 1,
    subcategoryId: 102,
  },
  {
    id: 8,
    name: "Leather Jacket",
    description: "Premium leather for a bold look.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGVhdGhlciUyMGphY2tldHxlbnwwfHwwfHx8MA%3D%3D",
    categoryId: 3,
    subcategoryId: 301,
  },
  {
    id: 9,
    name: "Espresso Machine",
    description: "Brew cafe-quality coffee at home.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
    categoryId: 2,
    subcategoryId: 201,
  },
];
