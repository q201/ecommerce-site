import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded shadow text-center">
      <h1 className="text-4xl font-bold mb-6">404</h1>
      <p className="text-lg mb-4">Page Not Found</p>
      <Link to="/" className="text-indigo-600 hover:underline">
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;
