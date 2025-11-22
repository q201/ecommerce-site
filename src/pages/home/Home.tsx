import React from 'react';
import type { HeroBanner, Category, ProductSummary } from '../../data/homeData';
import { heroBanner, categories, featuredProducts, bestSellers } from '../../data/homeData';
import { products } from '../../data/statusData';
import ProductCard from '../../components/ProductCard';

const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto mt-8 space-y-10">
      {/* Hero Banner */}
      <section className="relative rounded-lg overflow-hidden shadow-lg">
        <img
          src={heroBanner.image}
          alt={heroBanner.title}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-6">
          <h1 className="text-4xl font-bold mb-4 text-center">{heroBanner.title}</h1>
          <p className="mb-6 text-center max-w-xl">{heroBanner.subtitle}</p>
          <a
            href={heroBanner.ctaLink}
            className="bg-indigo-600 hover:bg-indigo-700 py-3 px-6 rounded text-lg font-semibold"
          >
            {heroBanner.ctaText}
          </a>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat: Category) => (
            <div key={cat.id} className="rounded shadow overflow-hidden cursor-pointer hover:shadow-lg transition">
              <img src={cat.image} alt={cat.name} className="w-full h-40 object-cover hover:scale-105 transition" />
              <div className="p-4 text-center font-semibold">{cat.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featuredProducts.map((prod: ProductSummary) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Best Sellers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {bestSellers.map((prod: ProductSummary) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Products by Category */}
      {categories.map((cat) => {
        const categoryProducts = products.filter((prod) =>
          prod.categoryId === parseInt(cat.id) &&
          !featuredProducts.some(fp => fp.id === prod.id) &&
          !bestSellers.some(bs => bs.id === prod.id)
        );
        if (categoryProducts.length > 0) {
          return (
            <section key={cat.id}>
              <h2 className="text-2xl font-semibold mb-6">{cat.name} Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {categoryProducts.slice(0, 6).map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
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
