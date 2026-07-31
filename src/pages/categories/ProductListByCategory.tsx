// import React from 'react';
// import { useParams } from 'react-router-dom';
// import { products, Product } from '../../data/statusData';
// import { categories, subcategories } from '../../data/categoriesData';
// import ProductCard from '../../components/ProductCard';

// const ProductListByCategory: React.FC = () => {
//   const { categoryId, subcategoryId } = useParams<{ categoryId: string; subcategoryId?: string }>();

//   const categoryNum = Number(categoryId);
//   const subcategoryNum = subcategoryId ? Number(subcategoryId) : undefined;

//   const category = categories.find(cat => cat.id === categoryNum);
//   const subcategory = subcategoryNum ? subcategories.find(sub => sub.id === subcategoryNum) : undefined;

//   const filteredProducts: Product[] = products.filter(product => {
//     if (subcategoryNum) {
//       return product.subcategoryId === subcategoryNum;
//     }
//     return product.categoryId === categoryNum;
//   });

//   if (!category) {
//     return <div className="p-6 text-center text-red-600">Category not found.</div>;
//   }

//   return (
//     <div className="max-w-7xl mx-auto mt-8">
//       <h1 className="text-3xl font-semibold mb-8">
//         Products in {subcategory ? subcategory.name : category.name}
//       </h1>
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
//         {filteredProducts.length === 0 && (
//           <div className="text-center col-span-full text-gray-600">No products found.</div>
//         )}
//         {filteredProducts.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductListByCategory;

//Gemini
import React from 'react';
import { useParams } from 'react-router-dom';
import { products, Product } from '../../data/statusData';
import { categories, subcategories } from '../../data/categoriesData';
import ProductCard from '../../components/ProductCard';

// 💡 Color Scheme Reference:
// Light Blue (sky-500) for primary elements/text
// Light Orange/Coral (orange-500) for borders/accents
// Light Green (lime-50/100) for subtle backgrounds

const ProductListByCategory: React.FC = () => {
  // 1. Get parameters from the URL
  const { categoryId, subcategoryId } = useParams<{ categoryId: string; subcategoryId?: string }>();

  // 2. Convert parameters to numbers
  const categoryNum = Number(categoryId);
  const subcategoryNum = subcategoryId ? Number(subcategoryId) : undefined;

  // 3. Find the category and subcategory objects
  const category = categories.find(cat => cat.id === categoryNum);
  const subcategory = subcategoryNum ? subcategories.find(sub => sub.id === subcategoryNum) : undefined;

  // 4. Filter products based on URL parameters
  const filteredProducts: Product[] = products.filter(product => {
    if (subcategoryNum) {
      // If subcategory is present, filter by subcategoryId
      return product.subcategoryId === subcategoryNum;
    }
    // Otherwise, filter by categoryId
    return product.categoryId === categoryNum;
  });

  // Handle case where the main category ID is invalid
  if (!category) {
    return (
      <div className="p-12 text-center text-xl font-bold text-red-600 bg-red-50 rounded-lg shadow-md max-w-lg mx-auto mt-12">
        Category not found. Please check the URL.
      </div>
    );
  }

  // 5. Render the list
  return (
    <div className="max-w-7xl mx-auto mt-10 p-4 bg-white rounded-xl shadow-2xl">
      
      {/* --- Title Section --- */}
      <h1 className="text-4xl font-extrabold mb-10 text-sky-700 border-l-4 border-orange-500 pl-4">
        {/* Dynamic Title based on whether a subcategory is selected */}
        Products in {subcategory ? subcategory.name : category.name}
      </h1>
      
      {/* --- Product Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        
        {/* Show message if no products are found */}
        {filteredProducts.length === 0 && (
          <div className="text-center col-span-full text-xl py-12 text-gray-700 bg-gray-50 rounded-lg shadow-inner">
            No products found in the **{subcategory ? subcategory.name : category.name}** collection yet.
          </div>
        )}

        {/* Map and render ProductCard component for each filtered product */}
        {filteredProducts.map(product => (
          // Applying a subtle light green background to the card for a consistent look
          <ProductCard
            key={product.id}
            product={product}
            className="bg-gray-50 hover:shadow-xl hover:border-sky-400 border border-transparent"
          />
        ))}
      </div>
    </div>
  );
};

export default ProductListByCategory;
