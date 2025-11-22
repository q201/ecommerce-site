import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const Header: React.FC = () => {
  const { state } = useCart();
  const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-indigo-600 text-white shadow p-4 flex justify-between items-center">
      <div className="text-2xl font-bold">
        <Link to="/">EcommerceSite</Link>
      </div>
      <nav>
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link to="/categories" className="hover:underline">
              Categories
            </Link>
          </li>
          <li>
            <Link to="/cart" className="flex items-center hover:underline relative">
              <ShoppingCart size={20} className="mr-1" />
              <span>Cart</span>
              {itemCount > 0 && (
                <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                  {itemCount}
                </span>
              )}
            </Link>
          </li>
          <li>
            <Link to="/profile" className="hover:underline">
              Profile
            </Link>
          </li>
          <li>
            <Link to="/login" className="hover:underline">
              Login
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
