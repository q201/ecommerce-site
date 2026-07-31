// import React from 'react';
// import { useParams } from 'react-router-dom';
// import { products } from '../../data/statusData';
// import { useCart } from '../../context/CartContext';
// import { ShoppingCart } from 'lucide-react';

// const ProductDetail: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const productId = parseInt(id || '0');
//   const product = products.find(p => p.id === productId);
//   const { dispatch } = useCart();

//   const handleAddToCart = () => {
//     if (product) {
//       dispatch({ type: 'ADD_ITEM', product });
//     }
//   };

//   if (!product) {
//     return <div className="p-6 text-center text-red-600">Product not found.</div>;
//   }

//   return (
//     <div className="max-w-7xl mx-auto mt-8">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div>
//           <img
//             src={product.image}
//             alt={product.name}
//             className="w-full h-96 object-cover rounded-lg shadow-lg hover:scale-105 transition"
//           />
//         </div>
//         <div className="flex flex-col justify-center">
//           <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
//           <p className="text-2xl text-indigo-600 font-semibold mb-6">${product.price.toFixed(2)}</p>
//           <p className="text-gray-700 mb-6">{product.description}</p>
//           {product.brand && (
//             <p className="text-sm text-gray-500 mb-4">Brand: {product.brand}</p>
//           )}
//           {product.categoryId && (
//             <p className="text-sm text-gray-500 mb-4">Category ID: {product.categoryId}</p>
//           )}
//           {product.subcategoryId && (
//             <p className="text-sm text-gray-500 mb-4">Subcategory ID: {product.subcategoryId}</p>
//           )}
//           {product.features && (
//             <div className="mb-6">
//               <h3 className="text-lg font-semibold mb-2">Features</h3>
//               <ul className="list-disc list-inside text-gray-600">
//                 {product.features.map((feature: string, index: number) => (
//                   <li key={index}>{feature}</li>
//                 ))}
//               </ul>
//             </div>
//           )}
//           {product.specifications && (
//             <div className="mb-6">
//               <h3 className="text-lg font-semibold mb-2">Specifications</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {Object.entries(product.specifications).map(([key, value]: [string, string]) => (
//                   <div key={key} className="flex justify-between">
//                     <span className="font-medium">{key}:</span>
//                     <span>{value}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//           <button
//             onClick={handleAddToCart}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded flex items-center space-x-2 w-fit"
//           >
//             <ShoppingCart size={20} />
//             <span>Add to Cart</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;

//Gemini
import React from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../../data/statusData';
import { useCart } from '../../context/CartContext';
import { ShoppingCart } from 'lucide-react';

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for primary elements/CTA
// Light Orange/Coral (orange-500) for prices/accents
// Light Green (lime-50/100) for subtle backgrounds

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || '0');
  const product = products.find(p => p.id === productId);
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    if (product) {
      dispatch({ type: 'ADD_ITEM', product });
      // Optional: Add a visual confirmation here (e.g., toast notification)
    }
  };

  if (!product) {
    return (
      <div className="p-12 text-center text-xl font-bold text-red-600 bg-red-50 rounded-lg shadow-md max-w-lg mx-auto mt-12">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* --- Product Image Section --- */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover rounded-xl shadow-xl border-4 border-gray-300 hover:scale-[1.02] transition duration-500"
          />
        </div>
        
        {/* --- Product Details Section --- */}
        <div className="flex flex-col justify-start">
          
          <h1 className="text-5xl font-extrabold mb-4 text-sky-700 border-b-2 border-orange-500 pb-2">
            {product.name}
          </h1>
          
          {/* Price */}
          <p className="text-3xl font-bold mb-6 text-orange-500">
            ${product.price.toFixed(2)}
          </p>
          
          {/* Description */}
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            {product.description}
          </p>
          
          {/* --- Attributes (Category/Brand) --- */}
          <div className="mb-6 space-y-1 text-gray-500 text-sm p-3 bg-gray-50 rounded-lg">
            {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
            {product.categoryId && <p><strong>Category ID:</strong> {product.categoryId}</p>}
            {product.subcategoryId && <p><strong>Subcategory ID:</strong> {product.subcategoryId}</p>}
          </div>

          {/* --- Features List --- */}
          {product.features && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3 text-sky-600">Key Features</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                {product.features.map((feature: string, index: number) => (
                  <li key={index} className="text-sm">{feature}</li>
                ))}
              </ul>
            </div>
          )}
          
          {/* --- Specifications Table --- */}
          {product.specifications && (
            <div className="mb-8 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <h3 className="text-xl font-semibold mb-3 text-sky-600">Specifications</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {Object.entries(product.specifications).map(([key, value]: [string, string]) => (
                  <div key={key} className="flex justify-between border-b border-gray-100 pb-1">
                    <span className="font-medium text-gray-700">{key}:</span>
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* --- Add to Cart Button --- */}
          <button
            onClick={handleAddToCart}
            // 💡 Primary CTA: Light Blue with Orange Hover
            className="bg-sky-500 hover:bg-orange-500 text-white font-bold py-4 px-8 rounded-full shadow-xl flex items-center justify-center space-x-3 w-full md:w-fit transition duration-300 transform hover:scale-[1.03] text-lg"
          >
            <ShoppingCart size={22} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
