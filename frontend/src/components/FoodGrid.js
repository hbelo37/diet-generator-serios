import React from 'react';
import { Search, UtensilsCrossed, Info } from 'lucide-react';
import FoodCard from './FoodCard';

const FoodGrid = ({ foods, loading, selectedCategory }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Searching for delicious Indian foods...</p>
        </div>
      </div>
    );
  }

  if (!foods || foods.length === 0) {
    return (
      <div className="text-center py-12">
        {selectedCategory === 'all' ? (
          <div className="max-w-md mx-auto">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to explore?</h3>
            <p className="text-gray-600 mb-6">
              Search for Indian foods above or select a category to discover authentic ingredients and their nutritional values.
            </p>
            <div className="bg-gradient-to-r from-primary-50 to-indian-50 rounded-lg p-4 border border-primary-100">
              <h4 className="font-medium text-primary-900 mb-2">🍽️ What you can find:</h4>
              <ul className="text-sm text-primary-800 space-y-1">
                <li>• Traditional cereals and millets</li>
                <li>• Fresh vegetables and fruits</li>
                <li>• Protein-rich pulses and legumes</li>
                <li>• Fresh seafood and meats</li>
                <li>• Dairy products and nuts</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <UtensilsCrossed className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No foods found</h3>
            <p className="text-gray-600">
              Try searching for a different term or select another category.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {selectedCategory === 'all' ? 'Search Results' : `${selectedCategory} Foods`}
        </h2>
        <p className="text-gray-600">
          Found {foods.length} food item{foods.length !== 1 ? 's' : ''}
          {selectedCategory !== 'all' && ` in ${selectedCategory}`}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>

      {foods.length > 0 && (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-full">
            <Info className="w-4 h-4" />
            <span>Showing {foods.length} results. Use search or categories to find more foods.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodGrid;
