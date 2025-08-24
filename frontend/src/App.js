import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchSection from './components/SearchSection';
import FoodGrid from './components/FoodGrid';
import CategoryFilter from './components/CategoryFilter';
import { Search, UtensilsCrossed, Apple, Fish, Wheat, Leaf } from 'lucide-react';

function App() {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/foods/categories');
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setFilteredFoods([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/foods/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
        setFilteredFoods([]);
      } else {
        setFilteredFoods(data.results);
      }
    } catch (err) {
      setError('Failed to search foods. Please try again.');
      setFilteredFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    
    if (category === 'all') {
      setFilteredFoods([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/foods/search?q=${encodeURIComponent(category)}`);
      const data = await response.json();
      
      if (data.error) {
        setError(data.error);
        setFilteredFoods([]);
      } else {
        setFilteredFoods(data.results);
      }
    } catch (err) {
      setError('Failed to fetch category foods. Please try again.');
      setFilteredFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (categoryName) => {
    const name = categoryName.toLowerCase();
    if (name.includes('cereal') || name.includes('millet')) return <Wheat className="w-4 h-4" />;
    if (name.includes('fruit')) return <Apple className="w-4 h-4" />;
    if (name.includes('fish') || name.includes('marine')) return <Fish className="w-4 h-4" />;
    if (name.includes('vegetable') || name.includes('leafy')) return <Leaf className="w-4 h-4" />;
    return <UtensilsCrossed className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Indian Diet Planner
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover authentic Indian foods with detailed nutritional information. 
            Search, explore categories, and plan your perfect Indian diet.
          </p>
        </div>

        <SearchSection onSearch={handleSearch} loading={loading} />
        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <CategoryFilter 
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              getCategoryIcon={getCategoryIcon}
            />
          </div>
          
          <div className="lg:col-span-3">
            <FoodGrid 
              foods={filteredFoods}
              loading={loading}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
