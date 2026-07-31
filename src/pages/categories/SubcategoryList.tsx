// import React from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { subcategories, categories } from '../../data/categoriesData';
// import type { Subcategory, Category } from '../../data/categoriesData';

// const SubcategoryList: React.FC = () => {
//   const { categoryId } = useParams<{ categoryId: string }>();
//   const categoryNumericId = Number(categoryId);

//   const category = categories.find(cat => cat.id === categoryNumericId);
//   const filteredSubcategories = subcategories.filter(sc => sc.categoryId === categoryNumericId);

//   if (!category) {
//     return <div className="p-6 text-center text-red-600">Category not found.</div>;
//   }

//   return (
//     <div className="max-w-7xl mx-auto mt-8">
//       <h1 className="text-3xl font-semibold mb-8">Subcategories of {category.name}</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
//         {filteredSubcategories.map((subcat: Subcategory) => (
//           <Link
//             key={subcat.id}
//             to={`/categories/${category.id}/subcategories/${subcat.id}`}
//             className="block rounded-lg shadow overflow-hidden hover:shadow-lg transition"
//           >
//             <img
//               src={subcat.image}
//               alt={subcat.name}
//               className="w-full h-48 object-cover hover:scale-105 transition"
//             />
//             <div className="p-4">
//               <h2 className="text-xl font-bold mb-2">{subcat.name}</h2>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SubcategoryList;
//Gemini
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { subcategories, categories } from '../../data/categoriesData';
import type { Subcategory, Category } from '../../data/categoriesData';

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for primary elements/text
// Light Orange/Coral (orange-500) for borders/accents
// Light Green (lime-50) for subtle card backgrounds

const SubcategoryList: React.FC = () => {
  // 1. Get the category ID from the URL
  const { categoryId } = useParams<{ categoryId: string }>();
  const categoryNumericId = Number(categoryId);

  // 2. Find the main Category and filter Subcategories
  const category = categories.find(cat => cat.id === categoryNumericId);
  const filteredSubcategories = subcategories.filter(sc => sc.categoryId === categoryNumericId);

  // Handle case where the main category ID is invalid
  if (!category) {
    return (
      <div className="p-12 text-center text-xl font-bold text-red-600 bg-red-50 rounded-lg shadow-md max-w-lg mx-auto mt-12">
        Category not found.
      </div>
    );
  }

  // 3. Render the Subcategory List
  return (
    <div className="max-w-7xl mx-auto mt-10 p-4 bg-white rounded-xl shadow-2xl">
      
      {/* --- Title Section --- */}
      <h1 className="text-4xl font-extrabold mb-10 text-sky-700 border-l-4 border-orange-500 pl-4">
        Subcategories of **{category.name}**
      </h1>

      {/* --- Subcategory Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Show message if no subcategories are found */}
        {filteredSubcategories.length === 0 && (
          <div className="text-center col-span-full text-xl py-12 text-gray-700 bg-lime-50 rounded-lg shadow-inner">
            There are no subcategories listed for **{category.name}** yet.
          </div>
        )}

        {filteredSubcategories.map((subcat: Subcategory) => (
          <Link
            key={subcat.id}
            // Builds the nested route: /categories/1/subcategories/5
            to={`/categories/${category.id}/subcategories/${subcat.id}`}
            // Styling with Light Colors
            className="block rounded-xl shadow-lg overflow-hidden bg-gray-50 hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border-2 border-transparent hover:border-orange-400"
          >
            {/* Subcategory Image */}
            <img
              src={subcat.image}
              alt={subcat.name}
              className="w-full h-56 object-cover hover:opacity-90 transition duration-300"
            />
            {/* Subcategory Name */}
            <div className="p-5 text-center bg-white">
              <h2 className="text-xl font-bold text-sky-700">
                {subcat.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SubcategoryList;
