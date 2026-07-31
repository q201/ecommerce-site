import React from 'react';

const FAQ: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto mt-8 p-4">
      <h1 className="text-3xl font-semibold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">How do I place an order?</h2>
          <p className="text-gray-700">Click on a product, add to cart, and proceed to checkout.</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">What are your shipping options?</h2>
          <p className="text-gray-700">We offer standard and express shipping.</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">How do I return an item?</h2>
          <p className="text-gray-700">Contact us within 30 days for return instructions.</p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
