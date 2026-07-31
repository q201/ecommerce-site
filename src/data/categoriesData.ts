export interface Subcategory {
  id: number;
  name: string;
  categoryId: number;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1201&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Latest electronic gadgets and devices."
  },
  {
    id: 2,
    name: "Furniture",
    image: "https://images.unsplash.com/photo-1487015307662-6ce6210680f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZ1cm5pdHVyZXxlbnwwfHwwfHx8MA%3D%3D",
    description: "Comfortable and stylish furniture for your home."
  },
  {
    id: 3,
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1635447272615-a414b7ea1df4?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Trendy fashion items and accessories."
  },
  {
    id: 4,
    name: "Books",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    description: "Wide selection of books for all interests."
  },
  {
    id: 5,
    name: "Sports",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80",
    description: "Sports equipment and gear."
  },
  {
    id: 6,
    name: "Beauty",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    description: "Beauty products and cosmetics."
  }
];

export const subcategories: Subcategory[] = [
  {
    id: 101,
    name: "Smartphones",
    categoryId: 1,
    image: "https://images.unsplash.com/photo-1640936343842-268f9d87e764?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U21hcnRwaG9uZXN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 102,
    name: "Laptops",
    categoryId: 1,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },{
    id: 201,
    name: "Living Room",
    categoryId: 2,
    image: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGl2aW5nJTIwcm9vbXN8ZW58MHx8MHx8fDA%3D"
  },{
    id: 202,
    name: "Office Chairs",
    categoryId: 2,
    image: "https://images.unsplash.com/photo-1594235048794-fae8583a5af5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG9mZmljZSUyMGNoYWlyc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 301,
    name: "Men's Clothing",
    categoryId: 3,
    image: "https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1lbnMlMjBjbG90aGluZ3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 302,
    name: "Women's Clothing",
    categoryId: 3,
    image: "https://images.unsplash.com/photo-1643825664857-7e6e4124f289?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tZW5zJTIwY2xvdGhpbmd8ZW58MHx8MHx8fDA%3D"},
  {
    id: 401,
    name: "Fiction",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZmljdGlvbiUyMGJvb2tzfGVufDB8fDB8fHww"
  },
  {
    id: 402,
    name: "Non-Fiction",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1509803874385-db7c23652552?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bm9uLWZpY3Rpb258ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 403,
    name: "Textbooks",
    categoryId: 4,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGV4dGJvb2tzfGVufDB8fDB8fHww"
  },
  {
    id: 501,
    name: "Ball Sports",
    categoryId: 5,
    image: "https://images.unsplash.com/photo-1604387456048-f58f4dbffc16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFsbCUyMHNwb3J0c3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 502,
    name: "Athletics",
    categoryId: 5,
    image: "https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXRobGV0aWNzfGVufDB8fDB8fHww"
  },
  {
    id: 503,
    name: "Swimming",
    categoryId: 5,
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3dpbW1pbmd8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 601,
    name: "Skincare",
    categoryId: 6,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2tpbmNhcmV8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 602,
    name: "Makeup",
    categoryId: 6,
    image: "https://images.unsplash.com/photo-1621600411688-4be93cd685e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFrZXVwfGVufDB8fDB8fHww"
  },
  {
    id: 603,
    name: "Hair Care",
    categoryId: 6,
    image: "https://images.unsplash.com/photo-1614872491179-9b74c586f6df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFpciUyMGNhcmV8ZW58MHx8MHx8fDA%3D"
  }
];
