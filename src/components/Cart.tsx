import React from 'react';
import { useCart } from '../context/CartContext';
import { X } from 'lucide-react';

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();

  const totalPrice = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-4 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Shopping Cart</h2>
      {state.items.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {state.items.map((item) => (
            <li key={item.id} className="flex justify-between items-center py-2">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                <button
                  onClick={() => dispatch({ type: 'REMOVE_ITEM', productId: item.id })}
                  aria-label={`Remove ${item.name} from cart`}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {state.items.length > 0 && (
        <div className="mt-4 font-bold text-right text-lg">
          Total: ${totalPrice.toFixed(2)}
        </div>
      )}
    </div>
  );
};

export default Cart;
