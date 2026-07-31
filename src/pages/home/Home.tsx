// import React from 'react';
// import type { HeroBanner, Category, ProductSummary } from '../../data/homeData';
// import { heroBanner, categories, featuredProducts, bestSellers } from '../../data/homeData';
// import { products } from '../../data/statusData';
// import ProductCard from '../../components/ProductCard';

// const Home: React.FC = () => {
//   return (
//     <div className="max-w-7xl mx-auto mt-8 space-y-10">
//       {/* Hero Banner */}
//       <section className="relative rounded-lg overflow-hidden shadow-lg">
//         <img
//           src={heroBanner.image}
//           alt={heroBanner.title}
//           className="w-full h-64 object-cover"
//         />
//         <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-6">
//           <h1 className="text-4xl font-bold mb-4 text-center">{heroBanner.title}</h1>
//           <p className="mb-6 text-center max-w-xl">{heroBanner.subtitle}</p>
//           <a
//             href={heroBanner.ctaLink}
//             className="bg-indigo-600 hover:bg-indigo-700 py-3 px-6 rounded text-lg font-semibold"
//           >
//             {heroBanner.ctaText}
//           </a>
//         </div>
//       </section>

//       {/* Categories Section */}
//       <section>
//         <h2 className="text-2xl font-semibold mb-6">Categories</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//           {categories.map((cat: Category) => (
//             <div key={cat.id} className="rounded shadow overflow-hidden cursor-pointer hover:shadow-lg transition">
//               <img src={cat.image} alt={cat.name} className="w-full h-40 object-cover hover:scale-105 transition" />
//               <div className="p-4 text-center font-semibold">{cat.name}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section>
//         <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//           {featuredProducts.map((prod: ProductSummary) => (
//             <ProductCard key={prod.id} product={prod} />
//           ))}
//         </div>
//       </section>

//       {/* Best Sellers */}
//       <section>
//         <h2 className="text-2xl font-semibold mb-6">Best Sellers</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//           {bestSellers.map((prod: ProductSummary) => (
//             <ProductCard key={prod.id} product={prod} />
//           ))}
//         </div>
//       </section>

//       {/* Products by Category */}
//       {categories.map((cat) => {
//         const categoryProducts = products.filter((prod) =>
//           prod.categoryId === parseInt(cat.id) &&
//           !featuredProducts.some(fp => fp.id === prod.id) &&
//           !bestSellers.some(bs => bs.id === prod.id)
//         );
//         if (categoryProducts.length > 0) {
//           return (
//             <section key={cat.id}>
//               <h2 className="text-2xl font-semibold mb-6">{cat.name} Products</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//                 {categoryProducts.slice(0, 6).map((prod) => (
//                   <ProductCard key={prod.id} product={prod} />
//                 ))}
//               </div>
//             </section>
//           );
//         }
//         return null;
//       })}
//     </div>
//   );
// };

// export default Home;

//Grmini 
import React from 'react';
import type { HeroBanner, Category, ProductSummary } from '../../data/homeData';
import { heroBanner, categories, featuredProducts, bestSellers } from '../../data/homeData';
import { products } from '../../data/statusData';
import ProductCard from '../../components/ProductCard';

// 💡 Color Scheme Updates (using Tailwind defaults for Light Green, Light Blue, and Light Orange/Coral)
// Main Brand/Accent Color: Light Blue (e.g., sky-400 or cyan-500)
// Secondary Accent Color: Light Orange (e.g., orange-400 or amber-500)
// Background/Highlight Color: Light Green (e.g., lime-100 or emerald-50)

const Home: React.FC = () => {
  return (
    // 💡 Overall Light Background
    <div className="max-w-7xl mx-auto mt-8 space-y-12 p-4 bg-white rounded-xl shadow-2xl">
      
      {/* --- Hero Banner --- */}
      <section className="relative rounded-xl overflow-hidden shadow-2xl">
        <img
          src={heroBanner.image}
          alt={heroBanner.title}
          className="w-full h-80 object-cover" // Increased height for impact
        />
        {/* 💡 Light Green Overlay for subtle effect */}
        <div className="absolute inset-0 bg-emerald-500 bg-opacity-30"></div> 
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8">
          {/* Text with shadow for visibility on light/bright backgrounds */}
          <h1 className="text-5xl font-extrabold mb-4 text-center text-shadow-lg drop-shadow-lg">
            {heroBanner.title}
          </h1>
          <p className="mb-8 text-xl text-center max-w-xl font-medium text-shadow-md">
            {heroBanner.subtitle}
          </p>
          <a
            href={heroBanner.ctaLink}
            // 💡 Primary CTA Button: Light Blue with Orange Hover
            className="bg-sky-500 hover:bg-orange-500 text-white py-4 px-10 rounded-full text-xl font-bold transition duration-300 transform hover:scale-105 shadow-xl"
          >
            {heroBanner.ctaText}
          </a>
        </div>
      </section>

      <hr className="border-gray-200" />

      {/* --- Categories Section --- */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-sky-700 border-l-4 border-orange-500 pl-3">
          Explore Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat: Category) => (
            <div 
              key={cat.id} 
              // 💡 Light Blue/Orange Background & Border on Hover
              className="rounded-xl shadow-lg overflow-hidden cursor-pointer bg-gray-50 hover:bg-sky-50 transition duration-300 transform hover:scale-[1.02] border-2 border-transparent hover:border-orange-400"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-48 object-cover transition duration-300 hover:opacity-90" 
              />
              <div className="p-4 text-center text-lg font-semibold text-gray-800">
                {cat.name}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-gray-200" />

      {/* --- Featured Products --- */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-sky-700 border-l-4 border-orange-500 pl-3">
          🌟 Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map((prod: ProductSummary) => (
            <ProductCard 
              key={prod.id} 
              product={prod} 
              // Assuming ProductCard can take a custom class for styling
              className="rounded-xl shadow-lg overflow-hidden cursor-pointer bg-gray-50 hover:bg-sky-50 transition duration-300 transform hover:scale-[1.02] border-2 border-transparent hover:border-orange-400"
            />
          ))}
        </div>
      </section>

      <hr className="border-gray-200" />

      {/* --- Best Sellers --- */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-sky-700 border-l-4 border-orange-500 pl-3">
          🔥 Best Sellers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {bestSellers.map((prod: ProductSummary) => (
            <ProductCard 
              key={prod.id} 
              product={prod} 
              className="rounded-xl shadow-lg overflow-hidden cursor-pointer bg-gray-50 hover:bg-sky-50 transition duration-300 transform hover:scale-[1.02] border-2 border-transparent hover:border-orange-400"
            />
          ))}
        </div>
      </section>

      <hr className="border-gray-200" />

      {/* --- Products by Category --- */}
      {categories.map((cat) => {
        const categoryProducts = products.filter((prod) =>
          prod.categoryId === parseInt(cat.id) &&
          !featuredProducts.some(fp => fp.id === prod.id) &&
          !bestSellers.some(bs => bs.id === prod.id)
        );
        if (categoryProducts.length > 0) {
          return (
            <section key={cat.id} className="pt-4">
              <h2 className="text-3xl font-bold mb-8 text-sky-700 border-l-4 border-orange-500 pl-3">
                {cat.name} Collection
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {categoryProducts.slice(0, 4).map((prod) => (
                  <ProductCard 
                  key={prod.id} 
                  product={prod} 
                  className="rounded-xl shadow-lg overflow-hidden cursor-pointer bg-gray-50 hover:bg-sky-50 transition duration-300 transform hover:scale-[1.02] border-2 border-transparent hover:border-orange-400"
                  />
                ))}
              </div>
            </section>
          );
        }
        return null;
      })}
    </div>
  );
};

export default Home;
