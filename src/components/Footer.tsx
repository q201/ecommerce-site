import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 p-4 mt-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center space-x-8 mb-4">
          <Link to="/about" className="hover:text-white">About</Link>
          <Link to="/contact" className="hover:text-white">Contact</Link>
          <Link to="/faq" className="hover:text-white">FAQ</Link>
          <Link to="/privacy" className="hover:text-white">Privacy</Link>
          <Link to="/terms" className="hover:text-white">Terms</Link>
        </div>
        <p className="text-center">© {new Date().getFullYear()} EcommerceSite. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
