// import React from 'react';
// import { useCart } from '../context/CartContext';
// import { X } from 'lucide-react';

// const Cart: React.FC = () => {
//   const { state, dispatch } = useCart();

//   const totalPrice = state.items.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   return (
//     <div className="bg-white rounded-lg shadow-md p-4 max-w-md mx-auto">
//       <h2 className="text-xl font-semibold mb-4">Shopping Cart</h2>
//       {state.items.length === 0 ? (
//         <p className="text-gray-600">Your cart is empty.</p>
//       ) : (
//         <ul className="divide-y divide-gray-200">
//           {state.items.map((item) => (
//             <li key={item.id} className="flex justify-between items-center py-2">
//               <div>
//                 <p className="font-medium">{item.name}</p>
//                 <p className="text-sm text-gray-500">
//                   Quantity: {item.quantity}
//                 </p>
//               </div>
//               <div className="flex items-center space-x-4">
//                 <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
//                 <button
//                   onClick={() => dispatch({ type: 'REMOVE_ITEM', productId: item.id })}
//                   aria-label={`Remove ${item.name} from cart`}
//                   className="text-red-500 hover:text-red-700"
//                 >
//                   <X size={16} />
//                 </button>
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}
//       {state.items.length > 0 && (
//         <div className="mt-4 font-bold text-right text-lg">
//           Total: ${totalPrice.toFixed(2)}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Cart;
//Gemini
import React from 'react';
import { useCart } from '../context/CartContext';
import { X, ShoppingCart } from 'lucide-react'; // Added ShoppingCart icon for empty state

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for title
// Light Orange/Coral (orange-600) for total price
// Light Green (lime-50) for container background

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();

  const totalPrice = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    // 💡 Apply soft background and rounded shadow
    <div className="bg-gray-50 rounded-xl shadow-2xl p-6 max-w-md mx-auto border-2 border-gray-100">
      
      {/* --- Title --- */}
      <h2 className="text-2xl font-bold mb-4 text-sky-700 border-b border-gray-300 pb-2">
        Shopping Cart Summary
      </h2>
      
      {/* --- Empty State --- */}
      {state.items.length === 0 ? (
        <div className="flex flex-col items-center py-6 text-gray-500">
          <ShoppingCart size={32} className="mb-2" />
          <p className="font-medium">Your cart is empty.</p>
        </div>
      ) : (
        /* --- Item List --- */
        <ul className="divide-y divide-gray-200">
          {state.items.map((item) => (
            <li key={item.id} className="flex justify-between items-center py-3">
              <div className="flex-1 pr-3">
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">
                  Qty: {item.quantity}
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                {/* Item Subtotal */}
                <span className="font-extrabold text-sm text-sky-600">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                
                {/* Remove Button */}
                <button
                  onClick={() => dispatch({ type: 'REMOVE_ITEM', productId: item.id })}
                  aria-label={`Remove ${item.name} from cart`}
                  // 💡 Style: Red for removal, subtle hover background
                  className="text-red-500 p-1 rounded-full hover:bg-red-100 transition duration-200"
                >
                  <X size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      
      {/* --- Total Price --- */}
      {state.items.length > 0 && (
        <div className="mt-4 pt-4 border-t-2 border-gray-300">
          <div className="flex justify-between font-bold text-lg">
            <span className="text-gray-800">Total:</span>
            {/* 💡 Style: Light Orange for total price */}
            <span className="text-orange-600">${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
