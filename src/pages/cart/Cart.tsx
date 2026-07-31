// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useCart } from '../../context/CartContext';
// import { Trash2, CreditCard } from 'lucide-react';
// import type { Address } from '../../context/CartContext';

// const Cart: React.FC = () => {
//   const { state, dispatch } = useCart();

//   const handleRemove = (id: number) => {
//     dispatch({ type: 'REMOVE_ITEM', productId: id });
//   };

//   const handleQuantityChange = (id: number, quantity: number) => {
//     if (quantity < 1) return;
//     dispatch({ type: 'UPDATE_QUANTITY', productId: id, quantity });
//   };

//   const subtotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
//   const deliveryCharge = subtotal > 0 ? 10 : 0;
//   const totalPrice = subtotal + deliveryCharge;

//   const [address, setAddress] = useState<Address>({
//     name: state.address?.name || '',
//     address: state.address?.address || '',
//     city: state.address?.city || '',
//     zip: state.address?.zip || '',
//     phone: state.address?.phone || '',
//   });

//   const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     const newAddress = { ...address, [name]: value };
//     setAddress(newAddress);
//     dispatch({ type: 'SET_ADDRESS', address: newAddress });
//   };

//   if (state.items.length === 0) {
//     return <div className="max-w-4xl mx-auto mt-8 text-center text-gray-600">Your cart is empty.</div>;
//   }

//   return (
//     <div className="max-w-4xl mx-auto mt-8">
//       <h1 className="text-3xl font-semibold mb-6">Your Shopping Cart</h1>
//       <div className="space-y-4">
//         {state.items.map(item => (
//           <div key={item.id} className="flex items-center border-b border-gray-300 pb-4">
//             <img src={item.image} alt={item.name} className="w-24 h-24 rounded object-cover" />
//             <div className="ml-4 flex-1">
//               <h2 className="text-xl font-semibold">{item.name}</h2>
//               <p className="text-gray-600">${item.price.toFixed(2)}</p>
//               <div className="flex items-center mt-2 space-x-4">
//                 <label htmlFor={`quantity-${item.id}`} className="text-sm font-medium">Qty:</label>
//                 <input
//                   id={`quantity-${item.id}`}
//                   type="number"
//                   min="1"
//                   value={item.quantity}
//                   onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
//                   className="w-16 border border-gray-300 rounded px-2 py-1"
//                 />
//                 <button
//                   onClick={() => handleRemove(item.id)}
//                   className="text-red-600 hover:text-red-800"
//                   aria-label="Remove item"
//                 >
//                   <Trash2 size={20} />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Address Form */}
//       <div className="mt-8 mb-6">
//         <h2 className="text-2xl font-semibold mb-4">Delivery Address</h2>
//         <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={address.name}
//             onChange={handleAddressChange}
//             className="border border-gray-300 rounded px-3 py-2"
//           />
//           <input
//             type="text"
//             name="phone"
//             placeholder="Phone Number"
//             value={address.phone}
//             onChange={handleAddressChange}
//             className="border border-gray-300 rounded px-3 py-2"
//           />
//           <input
//             type="text"
//             name="address"
//             placeholder="Address Line"
//             value={address.address}
//             onChange={handleAddressChange}
//             className="border border-gray-300 rounded px-3 py-2 md:col-span-2"
//           />
//           <input
//             type="text"
//             name="city"
//             placeholder="City"
//             value={address.city}
//             onChange={handleAddressChange}
//             className="border border-gray-300 rounded px-3 py-2"
//           />
//           <input
//             type="text"
//             name="zip"
//             placeholder="ZIP Code"
//             value={address.zip}
//             onChange={handleAddressChange}
//             className="border border-gray-300 rounded px-3 py-2"
//           />
//         </form>
//       </div>

//       <div className="mt-6 bg-gray-50 p-4 rounded">
//         <div className="flex justify-between">
//           <span>Subtotal:</span>
//           <span>${subtotal.toFixed(2)}</span>
//         </div>
//         <div className="flex justify-between">
//           <span>Delivery Charge:</span>
//           <span>${deliveryCharge.toFixed(2)}</span>
//         </div>
//         <div className="border-t pt-2 mt-2 flex justify-between text-2xl font-bold">
//           <span>Total:</span>
//           <span>${totalPrice.toFixed(2)}</span>
//         </div>
//       </div>

//       <div className="mt-6 text-right">
//         <Link to="/checkout" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded inline-block hover:scale-105 transition flex items-center space-x-2">
//           <CreditCard size={20} />
//           <span>Pay Now with Stripe</span>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Cart;
//Gemini
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Trash2, CreditCard } from 'lucide-react';
import type { Address } from '../../context/CartContext';

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for primary elements/CTA
// Light Orange/Coral (orange-500) for accents/highlights
// Light Green (lime-50/100) for subtle backgrounds

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();

  const handleRemove = (id: number) => {
    dispatch({ type: 'REMOVE_ITEM', productId: id });
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    // Prevent setting quantity below 1
    if (quantity < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', productId: id, quantity });
  };

  // --- Calculation Logic ---
  const subtotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 0 ? 10 : 0;
  const totalPrice = subtotal + deliveryCharge;

  // --- Address State Logic ---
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
    // Dispatch action to save address to global state
    dispatch({ type: 'SET_ADDRESS', address: newAddress });
  };

  // --- Empty Cart View ---
  if (state.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto mt-12 p-8 text-center text-2xl font-semibold text-sky-700 bg-gray-50 rounded-xl shadow-lg">
        <p className="mb-4">Your shopping cart is currently empty. 🛍️</p>
        <Link to="/" className="text-orange-500 hover:text-orange-600 underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  // --- Main Cart View ---
  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-2xl">
      <h1 className="text-4xl font-extrabold mb-8 text-sky-700 border-b-4 border-orange-500 pb-2">
        Your Shopping Cart
      </h1>

      {/* --- Cart Items List --- */}
      <div className="space-y-6">
        {state.items.map(item => (
          <div key={item.id} className="flex items-center border-b border-gray-200 pb-6">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-28 h-28 rounded-lg object-cover shadow-md" 
            />
            
            <div className="ml-6 flex-1 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
                <p className="text-2xl font-semibold text-orange-500 mt-1">${item.price.toFixed(2)}</p>
              </div>
              
              <div className="flex items-center space-x-6">
                {/* Quantity Input */}
                <div className="flex items-center space-x-2">
                  <label htmlFor={`quantity-${item.id}`} className="text-md font-medium text-gray-600">Qty:</label>
                  <input
                    id={`quantity-${item.id}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                    // 💡 Style: Light Blue accent on focus
                    className="w-16 border border-gray-300 rounded-lg px-3 py-1 text-center focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition duration-150"
                  />
                </div>
                
                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item.id)}
                  // 💡 Style: Red for removal, but light hover effect
                  className="text-red-500 p-2 rounded-full hover:bg-red-50 transition"
                  aria-label="Remove item"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-8 border-gray-200" />

      {/* --- Address Form --- */}
      <div className="mb-8 p-6 bg-gray-50 rounded-lg shadow-inner">
        <h2 className="text-2xl font-bold mb-5 text-sky-700 border-b border-gray-300 pb-2">
          Delivery Address 🏡
        </h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'name', placeholder: 'Full Name', value: address.name, col: 1 },
            { name: 'phone', placeholder: 'Phone Number', value: address.phone, col: 1 },
            { name: 'address', placeholder: 'Address Line', value: address.address, col: 2 },
            { name: 'city', placeholder: 'City', value: address.city, col: 1 },
            { name: 'zip', placeholder: 'ZIP Code', value: address.zip, col: 1 },
          ].map(field => (
            <input
              key={field.name}
              type="text"
              name={field.name}
              placeholder={field.placeholder}
              value={field.value}
              onChange={handleAddressChange}
              // 💡 Style: Light Blue accent on focus
              className={`border border-gray-300 rounded-lg px-4 py-2 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition ${field.col === 2 ? 'md:col-span-2' : ''}`}
            />
          ))}
        </form>
      </div>

      {/* --- Summary & Totals --- */}
      <div className="mt-6 bg-gray-100 p-6 rounded-lg shadow-md border-2 border-orange-300">
        <div className="flex justify-between text-lg mb-2">
          <span className="text-gray-700">Subtotal ({state.items.length} items):</span>
          <span className="font-medium">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg mb-4">
          <span className="text-gray-700">Delivery Charge:</span>
          <span className="font-medium text-orange-600">${deliveryCharge.toFixed(2)}</span>
        </div>

        <div className="border-t border-gray-300 pt-4 mt-4 flex justify-between text-3xl font-extrabold text-sky-700">
          <span>Order Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* --- Checkout Button --- */}
      <div className="mt-8 text-right">
        <Link 
          to="/checkout" 
          // 💡 Primary CTA Button: Light Blue with Orange Hover
          className="inline-flex items-center space-x-3 bg-sky-500 hover:bg-orange-500 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-xl transition duration-300 transform hover:scale-[1.03]"
        >
          <CreditCard size={22} />
          <span>Proceed to Checkout</span>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
