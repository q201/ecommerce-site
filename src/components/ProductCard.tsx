import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ProductSummary } from '../data/homeData';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Check } from 'lucide-react';

interface ProductCardProps {
  product: ProductSummary;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', product });
    setAdded(true);
  };

  return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition">
        <Link to={`/products/${product.id}`} className="block">
          <img src={product.image} alt={product.name} className="h-48 w-full object-cover hover:scale-105 transition" />
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600 flex-grow">{product.description}</p>
          </div>
        </Link>
          <div className="p-4 pt-0">
          <div className="flex items-center justify-between">
            <span className="text-indigo-600 font-bold text-lg">${product.price.toFixed(2)}</span>
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`py-2 px-4 rounded flex items-center space-x-2 text-sm transition-all ${
                added
                  ? 'bg-green-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-105'
              }`}
            >
              {added ? (
                <>
                  <Check size={16} />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
  );
};

export default ProductCard;
