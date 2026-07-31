// import React from 'react';
// import { categories } from '../../data/categoriesData';
// import type { Category } from '../../data/categoriesData';
// import { Link } from 'react-router-dom';

// const CategoryList: React.FC = () => {
//   return (
//     <div className="max-w-7xl mx-auto mt-8">
//       <h1 className="text-3xl font-semibold mb-8">Categories</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
//         {categories.map((category: Category) => (
//           <Link
//             key={category.id}
//             to={`/categories/${category.id}`}
//             className="block rounded-lg shadow overflow-hidden hover:shadow-lg transition"
//           >
//             <img
//               src={category.image}
//               alt={category.name}
//               className="w-full h-48 object-cover hover:scale-105 transition"
//             />
//             <div className="p-4">
//               <h2 className="text-xl font-bold mb-2">{category.name}</h2>
//               <p className="text-gray-600">{category.description}</p>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryList;

//Gemini
import React from 'react';
import { categories } from '../../data/categoriesData';
import type { Category } from '../../data/categoriesData';
import { Link } from 'react-router-dom';

/**
 * Renders a list of product categories using a grid layout.
 *
 * It pulls category data from a local file and uses react-router-dom's Link
 * to create clickable cards leading to individual category pages.
 */
const CategoryList: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto mt-8 p-4">
      <h1 className="text-4xl font-extrabold mb-10 text-gray-900 border-b-4 border-indigo-500 pb-2">
        Browse All Categories
      </h1>

      {/* Grid Layout for Category Cards (3 columns on large screens) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {categories.map((category: Category) => (
          <Link
            key={category.id}
            to={`/categories/${category.id}`}
            // Styling for the category card
            className="block rounded-xl shadow-xl overflow-hidden bg-white hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
          >
            {/* Category Image */}
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-56 object-cover hover:scale-[1.03] transition duration-500"
            />
            {/* Category Text Content */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2 text-indigo-700">
                {category.name}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {category.description}
              </p>
              <span className="mt-3 inline-block text-sm font-medium text-indigo-500 hover:text-indigo-600">
                View Products &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;