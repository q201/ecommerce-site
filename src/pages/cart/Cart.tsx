import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Trash2, CreditCard } from 'lucide-react';
import type { Address } from '../../context/CartContext';

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();

  const handleRemove = (id: number) => {
    dispatch({ type: 'REMOVE_ITEM', productId: id });
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', productId: id, quantity });
  };

  const subtotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 0 ? 10 : 0;
  const totalPrice = subtotal + deliveryCharge;

  const [address, setAddress] = useState<Address>({
    name: state.address?.name || '',
    address: state.address?.address || '',
    city: state.address?.city || '',
    zip: state.address?.zip || '',
    phone: state.address?.phone || '',
  });

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newAddress = { ...address, [name]: value };
    setAddress(newAddress);
    dispatch({ type: 'SET_ADDRESS', address: newAddress });
  };

  if (state.items.length === 0) {
    return <div className="max-w-4xl mx-auto mt-8 text-center text-gray-600">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h1 className="text-3xl font-semibold mb-6">Your Shopping Cart</h1>
      <div className="space-y-4">
        {state.items.map(item => (
          <div key={item.id} className="flex items-center border-b border-gray-300 pb-4">
            <img src={item.image} alt={item.name} className="w-24 h-24 rounded object-cover" />
            <div className="ml-4 flex-1">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-600">${item.price.toFixed(2)}</p>
              <div className="flex items-center mt-2 space-x-4">
                <label htmlFor={`quantity-${item.id}`} className="text-sm font-medium">Qty:</label>
                <input
                  id={`quantity-${item.id}`}
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                  className="w-16 border border-gray-300 rounded px-2 py-1"
                />
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-600 hover:text-red-800"
                  aria-label="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Address Form */}
      <div className="mt-8 mb-6">
        <h2 className="text-2xl font-semibold mb-4">Delivery Address</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={address.name}
            onChange={handleAddressChange}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={address.phone}
            onChange={handleAddressChange}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="text"
            name="address"
            placeholder="Address Line"
            value={address.address}
            onChange={handleAddressChange}
            className="border border-gray-300 rounded px-3 py-2 md:col-span-2"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={address.city}
            onChange={handleAddressChange}
            className="border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="text"
            name="zip"
            placeholder="ZIP Code"
            value={address.zip}
            onChange={handleAddressChange}
            className="border border-gray-300 rounded px-3 py-2"
          />
        </form>
      </div>

      <div className="mt-6 bg-gray-50 p-4 rounded">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery Charge:</span>
          <span>${deliveryCharge.toFixed(2)}</span>
        </div>
        <div className="border-t pt-2 mt-2 flex justify-between text-2xl font-bold">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-6 text-right">
        <Link to="/checkout" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded inline-block hover:scale-105 transition flex items-center space-x-2">
          <CreditCard size={20} />
          <span>Pay Now with Stripe</span>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
