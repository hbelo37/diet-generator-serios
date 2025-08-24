import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';

const SearchSection = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const popularSearches = [
    'rice', 'dal', 'roti', 'curry', 'paneer', 'chicken', 'fish', 'vegetables'
  ];

  const handlePopularSearch = (searchTerm) => {
    setQuery(searchTerm);
    onSearch(searchTerm);
  };

  return (
    <div className="mb-8">
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search for Indian foods... (e.g., rice, dal, paneer)"
              className="input-field pl-12 pr-4 text-lg"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Search'
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-3 flex items-center justify-center">
            <Sparkles className="w-4 h-4 mr-2 text-primary-500" />
            Popular searches:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {popularSearches.map((searchTerm) => (
              <button
                key={searchTerm}
                onClick={() => handlePopularSearch(searchTerm)}
                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-colors duration-200"
              >
                {searchTerm}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;
