import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange, getCategoryIcon }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Food Categories</h3>
      
      <div className="space-y-2">
        <button
          onClick={() => onCategoryChange('all')}
          className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-3 ${
            selectedCategory === 'all'
              ? 'bg-primary-100 text-primary-700 border border-primary-200'
              : 'hover:bg-gray-50 text-gray-700'
          }`}
        >
          <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">A</span>
          </div>
          <span className="font-medium">All Categories</span>
        </button>

        {categories.map((category) => (
          <button
            key={category.category}
            onClick={() => onCategoryChange(category.category)}
            className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 flex items-center justify-between ${
              selectedCategory === category.category
                ? 'bg-primary-100 text-primary-700 border border-primary-200'
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="text-primary-600">
                {getCategoryIcon(category.category)}
              </div>
              <span className="font-medium">{category.category}</span>
            </div>
            <span className={`text-sm px-2 py-1 rounded-full ${
              selectedCategory === category.category
                ? 'bg-primary-200 text-primary-800'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {category.count}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 Tip</h4>
        <p className="text-sm text-blue-800">
          Click on any category to see all foods in that group, or use the search bar to find specific foods by name.
        </p>
      </div>
    </div>
  );
};

export default CategoryFilter;
