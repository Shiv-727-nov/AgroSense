// Example of how to use the GoogleTranslate component in your agricultural platform

import React from 'react';
import GoogleTranslate from '../hooks/GoogleTranslate';
<div className="translation-widget">
    <GoogleTranslate />
</div>

const TranslationExample: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Agricultural Tips</h1>
      
      {/* Google Translate Widget */}
      <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <h2 className="text-lg font-semibold mb-2">Translate this page:</h2>
        <GoogleTranslate />
      </div>

      {/* Your agricultural content */}
      <div className="space-y-4">
        <section>
          <h2 className="text-2xl font-semibold text-green-600 mb-3">
            Crop Rotation Benefits
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            Crop rotation is a farming practice where different types of crops are grown 
            in the same area across different seasons. This helps maintain soil health, 
            reduce pest buildup, and improve overall farm productivity.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-green-600 mb-3">
            Organic Pest Control
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            Natural pest control methods include companion planting, beneficial insects, 
            neem oil applications, and maintaining proper soil health. These methods 
            protect crops without harmful chemicals.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-green-600 mb-3">
            Water Conservation
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            Efficient irrigation techniques like drip irrigation, mulching, and 
            rainwater harvesting can significantly reduce water usage while 
            maintaining healthy crop growth.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TranslationExample;
