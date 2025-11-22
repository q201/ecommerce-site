import React from 'react';
import { categories } from '../../data/categoriesData';
import type { Category } from '../../data/categoriesData';
import { Link } from 'react-router-dom';

const CategoryList: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h1 className="text-3xl font-semibold mb-8">Categories</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {categories.map((category: Category) => (
          <Link
            key={category.id}
            to={`/categories/${category.id}`}
            className="block rounded-lg shadow overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-48 object-cover hover:scale-105 transition"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{category.name}</h2>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
