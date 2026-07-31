// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import { ShoppingCart } from 'lucide-react';

// const Header: React.FC = () => {
//   const { state } = useCart();
//   const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

//   return (
//     <header className="bg-indigo-600 text-white shadow p-4 flex justify-between items-center">
//       <div className="text-2xl font-bold">
//         <Link to="/">EcommerceSite</Link>
//       </div>
//       <nav>
//         <ul className="flex space-x-6">
//           <li>
//             <Link to="/" className="hover:underline">
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link to="/categories" className="hover:underline">
//               Categories
//             </Link>
//           </li>
//           <li>
//             <Link to="/cart" className="flex items-center hover:underline relative">
//               <ShoppingCart size={20} className="mr-1" />
//               <span>Cart</span>
//               {itemCount > 0 && (
//                 <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-2 py-1">
//                   {itemCount}
//                 </span>
//               )}
//             </Link>
//           </li>
//           <li>
//             <Link to="/profile" className="hover:underline">
//               Profile
//             </Link>
//           </li>
//           <li>
//             <Link to="/login" className="hover:underline">
//               Login
//             </Link>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;
//Gemini
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

// 💡 Color Scheme Reference:
// Header Background: Dark Sky Blue (sky-800) for contrast
// Text/Logo: White (text-white)
// Accent/Hover: Light Orange (text-orange-300)
// Cart Badge: Orange-500 for high visibility

const Header: React.FC = () => {
  const { state } = useCart();
  const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    // 💡 Apply deep Sky Blue background
    <header className="bg-sky-800 text-white shadow-xl p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* --- Logo --- */}
        <div className="text-3xl font-extrabold tracking-tight">
          <Link to="/" className="hover:text-orange-300 transition duration-200">
            EcoShop 🌿
          </Link>
        </div>
        
        {/* --- Navigation Links --- */}
        <nav>
          <ul className="flex space-x-8 text-lg font-medium">
            <li>
              <Link to="/" className="hover:text-orange-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/categories" className="hover:text-orange-300 transition">
                Categories
              </Link>
            </li>
            
            {/* Cart Link with Badge */}
            <li>
              <Link to="/cart" className="flex items-center hover:text-orange-300 transition relative">
                <ShoppingCart size={22} className="mr-1" />
                <span className="hidden sm:inline">Cart</span>
                {itemCount > 0 && (
                  // 💡 Cart Badge: Bright Orange for contrast
                  <span className="ml-2 bg-orange-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center absolute top-[-10px] right-[-15px] sm:static sm:ml-1">
                    {itemCount}
                  </span>
                )}
              </Link>
            </li>
            
            {/* Auth/Profile Links */}
            <li>
              <Link to="/profile" className="hover:text-orange-300 transition">
                Profile
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-orange-300 transition">
                Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;