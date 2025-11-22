import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { subcategories, categories } from '../../data/categoriesData';
import type { Subcategory, Category } from '../../data/categoriesData';

const SubcategoryList: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const categoryNumericId = Number(categoryId);

  const category = categories.find(cat => cat.id === categoryNumericId);
  const filteredSubcategories = subcategories.filter(sc => sc.categoryId === categoryNumericId);

  if (!category) {
    return <div className="p-6 text-center text-red-600">Category not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h1 className="text-3xl font-semibold mb-8">Subcategories of {category.name}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {filteredSubcategories.map((subcat: Subcategory) => (
          <Link
            key={subcat.id}
            to={`/categories/${category.id}/subcategories/${subcat.id}`}
            className="block rounded-lg shadow overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={subcat.image}
              alt={subcat.name}
              className="w-full h-48 object-cover hover:scale-105 transition"
            />
            <div className="p-4">
              <h2 className="text-xl font-bold mb-2">{subcat.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SubcategoryList;
