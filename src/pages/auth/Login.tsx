// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

// const Login: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Dummy validation
//     if (!email || !password) {
//       setError('Please enter email and password.');
//       return;
//     }
//     setError('');
//     alert(`Logging in with email: ${email}`); // Placeholder
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>
//       {error && <div className="mb-4 text-red-600">{error}</div>}
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="email">
//             Email
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="w-full border border-gray-300 px-3 py-2 rounded"
//             value={email}
//             onChange={e => setEmail(e.target.value)}
//             placeholder="you@example.com"
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="w-full border border-gray-300 px-3 py-2 rounded"
//             value={password}
//             onChange={e => setPassword(e.target.value)}
//             placeholder="Your password"
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
//         >
//           Login
//         </button>
//       </form>
//       <div className="mt-4 text-center">
//         <Link to="/register" className="text-indigo-600 hover:underline mr-4">
//           Register
//         </Link>
//         <Link to="/forgot-password" className="text-indigo-600 hover:underline">
//           Forgot Password?
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Login;
//Gemini
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for primary elements/CTA and links
// Light Orange/Coral (orange-500) for error states
// Light Green (lime-50/100) for subtle backgrounds

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Dummy validation
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    
    setError('');
    console.log(`Attempting to log in with email: ${email}`);
    alert(`Successfully logged in (placeholder action)`); // Placeholder
    
    // Placeholder for actual API call and redirection
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-white rounded-xl shadow-2xl border border-gray-100">
      
      {/* --- Title --- */}
      <h2 className="text-3xl font-bold mb-8 text-center text-sky-700">
        Welcome Back
      </h2>
      
      {/* --- Error Message --- */}
      {error && (
        // 💡 Error Style: Light Orange background and border
        <div className="mb-4 p-3 text-center text-white bg-orange-500 rounded font-medium shadow-md border border-orange-600">
          ⚠️ {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Email Input */}
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="email">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            // 💡 Style: Light blue focus ring
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200"
          />
        </div>
        
        {/* Password Input */}
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            // 💡 Style: Light blue focus ring
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200"
          />
        </div>
        
        {/* Submit Button */}
        <button
          type="submit"
          // 💡 Primary CTA: Light Blue with Orange Hover
          className="w-full bg-sky-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-orange-500 transition duration-300 transform hover:scale-[1.01]"
        >
          Login
        </button>
      </form>
      
      {/* --- Links --- */}
      <div className="mt-6 text-center text-gray-600">
        <Link to="/register" className="text-sky-600 hover:text-orange-500 hover:underline font-medium mr-6">
          Create Account
        </Link>
        <Link to="/forgot-password" className="text-sky-600 hover:text-orange-500 hover:underline font-medium">
          Forgot Password?
        </Link>
      </div>
    </div>
  );
};

export default Login;
