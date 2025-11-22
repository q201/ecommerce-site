import React from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../../data/statusData';
import { useCart } from '../../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || '0');
  const product = products.find(p => p.id === productId);
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    if (product) {
      dispatch({ type: 'ADD_ITEM', product });
    }
  };

  if (!product) {
    return <div className="p-6 text-center text-red-600">Product not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg shadow-lg hover:scale-105 transition"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl text-indigo-600 font-semibold mb-6">${product.price.toFixed(2)}</p>
          <p className="text-gray-700 mb-6">{product.description}</p>
          {product.brand && (
            <p className="text-sm text-gray-500 mb-4">Brand: {product.brand}</p>
          )}
          {product.categoryId && (
            <p className="text-sm text-gray-500 mb-4">Category ID: {product.categoryId}</p>
          )}
          {product.subcategoryId && (
            <p className="text-sm text-gray-500 mb-4">Subcategory ID: {product.subcategoryId}</p>
          )}
          {product.features && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Features</h3>
              <ul className="list-disc list-inside text-gray-600">
                {product.features.map((feature: string, index: number) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}
          {product.specifications && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]: [string, string]) => (
                  <div key={key} className="flex justify-between">
                    <span className="font-medium">{key}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <button
            onClick={handleAddToCart}
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded flex items-center space-x-2 w-fit"
          >
            <ShoppingCart size={20} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
