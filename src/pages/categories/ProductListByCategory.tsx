import React from 'react';
import { useParams } from 'react-router-dom';
import { products, Product } from '../../data/statusData';
import { categories, subcategories } from '../../data/categoriesData';
import ProductCard from '../../components/ProductCard';

const ProductListByCategory: React.FC = () => {
  const { categoryId, subcategoryId } = useParams<{ categoryId: string; subcategoryId?: string }>();

  const categoryNum = Number(categoryId);
  const subcategoryNum = subcategoryId ? Number(subcategoryId) : undefined;

  const category = categories.find(cat => cat.id === categoryNum);
  const subcategory = subcategoryNum ? subcategories.find(sub => sub.id === subcategoryNum) : undefined;

  const filteredProducts: Product[] = products.filter(product => {
    if (subcategoryNum) {
      return product.subcategoryId === subcategoryNum;
    }
    return product.categoryId === categoryNum;
  });

  if (!category) {
    return <div className="p-6 text-center text-red-600">Category not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto mt-8">
      <h1 className="text-3xl font-semibold mb-8">
        Products in {subcategory ? subcategory.name : category.name}
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {filteredProducts.length === 0 && (
          <div className="text-center col-span-full text-gray-600">No products found.</div>
        )}
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductListByCategory;
