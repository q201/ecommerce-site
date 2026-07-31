// import React, { useState } from 'react';

// const Profile: React.FC = () => {
//   const [name, setName] = useState('John Doe');
//   const [email, setEmail] = useState('john@example.com');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name || !email) {
//       setError('Name and email are required.');
//       return;
//     }
//     if (password && password !== confirmPassword) {
//       setError('Passwords do not match.');
//       return;
//     }
//     setError('');
//     setMessage('Profile updated successfully (not really, this is mock).');
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-semibold mb-6 text-center">Profile</h2>
//       {error && <div className="mb-4 text-red-600">{error}</div>}
//       {message && <div className="mb-4 text-green-600">{message}</div>}
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="name">
//             Name
//           </label>
//           <input
//             type="text"
//             id="name"
//             className="w-full border border-gray-300 px-3 py-2 rounded"
//             value={name}
//             onChange={e => setName(e.target.value)}
//             placeholder="Your name"
//           />
//         </div>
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
//             placeholder="Your email"
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="password">
//             New Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="w-full border border-gray-300 px-3 py-2 rounded"
//             value={password}
//             onChange={e => setPassword(e.target.value)}
//             placeholder="Change password"
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="confirmPassword">
//             Confirm Password
//           </label>
//           <input
//             type="password"
//             id="confirmPassword"
//             className="w-full border border-gray-300 px-3 py-2 rounded"
//             value={confirmPassword}
//             onChange={e => setConfirmPassword(e.target.value)}
//             placeholder="Confirm new password"
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
//         >
//           Update Profile
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Profile;
// Gemini
import React, { useState } from 'react';

// 💡 Color Scheme Reference:
// Light Blue (sky-500/700) for primary elements/CTA and links
// Light Orange/Coral (orange-500) for error states
// Light Green (lime-50/100) for subtle backgrounds and success messages

const Profile: React.FC = () => {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Clear previous messages
    setMessage('');
    
    // --- Validation Logic ---
    if (!name || !email) {
      setError('Name and email are required.');
      return;
    }
    if (password && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    // Success/Mock Update
    setError('');
    // 💡 Apply Light Green to success message background
    setMessage('Profile updated successfully (not really, this is mock).'); 
    
    // Reset password fields after attempted update (good practice)
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-white rounded-xl shadow-2xl border border-gray-100">
      
      {/* --- Title --- */}
      <h2 className="text-3xl font-bold mb-8 text-center text-sky-700">
        Update Your Profile
      </h2>
      
      {/* --- Error/Message Alerts --- */}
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
        
        {/* Name Input */}
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Your name"
            value={name}
            onChange={e => setName(e.target.value)}
            // 💡 Style: Light blue focus ring
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200"
          />
        </div>
        
        {/* Email Input */}
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            // 💡 Style: Light blue focus ring
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200"
          />
        </div>
        
        <hr className="border-gray-100" />
        
        {/* New Password Input */}
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="password">
            New Password (optional)
          </label>
          <input
            type="password"
            id="password"
            placeholder="Change password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            // 💡 Style: Light blue focus ring
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-200"
          />
        </div>
        
        {/* Confirm Password Input */}
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="confirmPassword">
            Confirm New Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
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
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;
