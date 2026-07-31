// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import type { ProductSummary } from '../data/homeData';
// import { useCart } from '../context/CartContext';
// import { ShoppingCart, Check } from 'lucide-react';

// interface ProductCardProps {
//   product: ProductSummary;
// }

// const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
//   const { dispatch } = useCart();
//   const [added, setAdded] = useState(false);

//   const handleAddToCart = () => {
//     dispatch({ type: 'ADD_ITEM', product });
//     setAdded(true);
//   };

//   return (
//       <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition">
//         <Link to={`/products/${product.id}`} className="block">
//           <img src={product.image} alt={product.name} className="h-48 w-full object-cover hover:scale-105 transition" />
//           <div className="p-4 flex flex-col flex-grow">
//             <h3 className="text-lg font-semibold">{product.name}</h3>
//             <p className="text-gray-600 flex-grow">{product.description}</p>
//           </div>
//         </Link>
//           <div className="p-4 pt-0">
//           <div className="flex items-center justify-between">
//             <span className="text-indigo-600 font-bold text-lg">${product.price.toFixed(2)}</span>
//             <button
//               onClick={handleAddToCart}
//               disabled={added}
//               className={`py-2 px-4 rounded flex items-center space-x-2 text-sm transition-all ${
//                 added
//                   ? 'bg-green-600 text-white'
//                   : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:scale-105'
//               }`}
//             >
//               {added ? (
//                 <>
//                   <Check size={16} />
//                   <span>Added!</span>
//                 </>
//               ) : (
//                 <>
//                   <ShoppingCart size={16} />
//                   <span>Add to Cart</span>
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//   );
// };

// export default ProductCard;
//Gemini
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { ProductSummary } from '../data/homeData';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Check } from 'lucide-react';

interface ProductCardProps {
  product: ProductSummary;
  // Optional prop to pass custom Tailwind classes to the outer div
  className?: string; 
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);

  // Reset the "Added!" state after a short delay
  useEffect(() => {
    if (added) {
      const timer = setTimeout(() => setAdded(false), 2000); 
      return () => clearTimeout(timer);
    }
  }, [added]);

  const handleAddToCart = (e: React.MouseEvent) => {
    // Prevent navigating to the product detail page when clicking the button
    e.preventDefault(); 
    e.stopPropagation();

    dispatch({ type: 'ADD_ITEM', product });
    setAdded(true);
  };

  return (
    // 💡 Overall Card Styling: Light Green border on hover, soft shadow
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition duration-300 transform hover:shadow-2xl hover:border-2 ${className}`}>
      
      {/* --- Image and Details Link --- */}
      <Link to={`/products/${product.id}`} className="block flex-grow">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover transition duration-300 hover:opacity-90" 
        />
        
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-xl font-bold mb-1 text-gray-800">{product.name}</h3>
          <p className="text-sm text-gray-600 flex-grow">{product.description}</p>
        </div>
      </Link>
      
      {/* --- Price and CTA --- */}
      <div className="p-4 pt-0">
        <div className="flex items-center justify-between">
          
          {/* Price */}
          {/* 💡 Style: Light Orange for price */}
          <span className="text-orange-600 font-extrabold text-2xl">${product.price.toFixed(2)}</span>
          
          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`py-2 px-4 rounded-full flex items-center space-x-2 text-sm font-semibold transition-all duration-300 shadow-md ${
              added
                ? 'bg-emerald-500 text-white' // 💡 Added State: Light Green
                : 'bg-sky-500 hover:bg-orange-500 text-white' // 💡 Default State: Light Blue with Orange Hover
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