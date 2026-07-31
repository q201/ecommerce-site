// import React from 'react';
// import { Link } from 'react-router-dom';

// const Footer: React.FC = () => {
//   return (
//     <footer className="bg-gray-800 text-gray-300 p-4 mt-10">
//       <div className="max-w-4xl mx-auto">
//         <div className="flex justify-center space-x-8 mb-4">
//           <Link to="/about" className="hover:text-white">About</Link>
//           <Link to="/contact" className="hover:text-white">Contact</Link>
//           <Link to="/faq" className="hover:text-white">FAQ</Link>
//           <Link to="/privacy" className="hover:text-white">Privacy</Link>
//           <Link to="/terms" className="hover:text-white">Terms</Link>
//         </div>
//         <p className="text-center">© {new Date().getFullYear()} EcommerceSite. All rights reserved.</p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
//Gemini
import React from 'react';
import { Link } from 'react-router-dom';

// 💡 Color Scheme Reference:
// Footer Background: Dark Sky Blue (sky-900) for contrast
// Text: Light Sky Blue (text-sky-200)
// Accent/Hover: Light Orange (hover:text-orange-300)

const Footer: React.FC = () => {
  return (
    // 💡 Apply deep Sky Blue background, add padding and top margin
    <footer className="bg-sky-900 text-sky-200 p-8 mt-12 shadow-inner">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Logo / Primary Links --- */}
        <div className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-sky-700 mb-6">
          <Link to="/" className="text-3xl font-extrabold tracking-tight mb-4 sm:mb-0 hover:text-orange-300 transition duration-200">
            EcoShop 🌿
          </Link>
          <div className="flex space-x-6 text-lg">
            <Link to="/about" className="hover:text-orange-300 transition">About</Link>
            <Link to="/contact" className="hover:text-orange-300 transition">Contact</Link>
          </div>
        </div>

        {/* --- Secondary Links --- */}
        <div className="flex justify-center space-x-8 mb-6 text-sm">
          <Link to="/faq" className="hover:text-orange-300 transition">FAQ</Link>
          <Link to="/privacy" className="hover:text-orange-300 transition">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-orange-300 transition">Terms of Service</Link>
          <Link to="/shipping" className="hover:text-orange-300 transition">Shipping & Returns</Link>
        </div>

        {/* --- Copyright --- */}
        <p className="text-center text-sm text-sky-400">
          © {new Date().getFullYear()} EcoShop. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;