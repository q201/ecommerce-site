// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

// const ForgotPassword: React.FC = () => {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!email) {
//       setError('Please enter your email.');
//       return;
//     }
//     setError('');
//     setMessage('If this email is registered, you will receive password reset instructions.');
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-semibold mb-6 text-center">Forgot Password</h2>
//       {error && <div className="mb-4 text-red-600">{error}</div>}
//       {message && <div className="mb-4 text-green-600">{message}</div>}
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
//         <button
//           type="submit"
//           className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
//         >
//           Send Reset Instructions
//         </button>
//       </form>
//       <div className="mt-4 text-center">
//         <Link to="/login" className="text-indigo-600 hover:underline mr-4">
//           Login
//         </Link>
//         <Link to="/register" className="text-indigo-600 hover:underline">
//           Register
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;
//Gemini
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for primary elements/CTA and links
// Light Orange/Coral (orange-500) for error states
// Light Green (lime-50/100) for subtle backgrounds and success messages

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Clear previous messages
    setMessage('');
    
    if (!email) {
      setError('Please enter your email.');
      return;
    }
    
    setError('');
    // Mock success message with light green theme text
    setMessage('If this email is registered, you will receive password reset instructions.');
    
    // Placeholder for actual API call (e.g., axios.post('/api/password/forgot', { email }))
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-white rounded-xl shadow-2xl border border-gray-100">
      
      {/* --- Title --- */}
      <h2 className="text-3xl font-bold mb-8 text-center text-sky-700">
        Forgot Password?
      </h2>
      
      {/* --- Message Alerts --- */}
      {error && (
        // 💡 Error Style: Light Orange background and border
        <div className="mb-4 p-3 text-center text-white bg-orange-500 rounded font-medium shadow-md border border-orange-600">
          ⚠️ {error}
        </div>
      )}
      {message && (
        // 💡 Success Style: Light Green background and border
        <div className="mb-4 p-3 text-center text-blue-700 bg-blue-100 rounded font-medium shadow-md border border-blue-300">
          ✅ {message}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <p className="text-gray-600 text-center pb-2">
            Enter your email to receive a password reset link.
        </p>
        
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
        
        {/* Submit Button */}
        <button
          type="submit"
          // 💡 Primary CTA: Light Blue with Orange Hover
          className="w-full bg-sky-500 text-white font-bold py-3 rounded-lg shadow-md hover:bg-orange-500 transition duration-300 transform hover:scale-[1.01]"
        >
          Send Reset Instructions
        </button>
      </form>
      
      {/* --- Links --- */}
      <div className="mt-6 text-center text-gray-600 space-x-4">
        <Link to="/login" className="text-sky-600 hover:text-orange-500 hover:underline font-medium">
          &larr; Back to Login
        </Link>
        <Link to="/register" className="text-sky-600 hover:text-orange-500 hover:underline font-medium">
          Register
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
