import React from 'react';
import { Tag, Info } from 'lucide-react';

const FoodCard = ({ food }) => {
  const formatNutritionValue = (value) => {
    if (value === 0 || value === null || value === undefined) return '0';
    return value.toFixed(1);
  };

  const getCategoryColor = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes('cereal') || cat.includes('millet')) return 'bg-amber-100 text-amber-800';
    if (cat.includes('fruit')) return 'bg-green-100 text-green-800';
    if (cat.includes('vegetable') || cat.includes('leafy')) return 'bg-emerald-100 text-emerald-800';
    if (cat.includes('fish') || cat.includes('marine')) return 'bg-blue-100 text-blue-800';
    if (cat.includes('meat') || cat.includes('poultry')) return 'bg-red-100 text-red-800';
    if (cat.includes('pulse') || cat.includes('legume')) return 'bg-purple-100 text-purple-800';
    if (cat.includes('dairy') || cat.includes('milk')) return 'bg-sky-100 text-sky-800';
    if (cat.includes('nut') || cat.includes('seed')) return 'bg-orange-100 text-orange-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="card group hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-primary-700 transition-colors duration-200">
            {food.name}
          </h3>
          <div className="flex items-center space-x-2 mb-2">
            <span className={`nutrition-badge ${getCategoryColor(food.category)}`}>
              {food.category}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {food.unit}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">
            {formatNutritionValue(food.calories)}
          </div>
          <div className="text-xs text-gray-500">kcal</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center">
          <div className="nutrition-badge nutrition-protein mb-1">
            {formatNutritionValue(food.protein)}g
          </div>
          <div className="text-xs text-gray-600">Protein</div>
        </div>
        <div className="text-center">
          <div className="nutrition-badge nutrition-carbs mb-1">
            {formatNutritionValue(food.carbs)}g
          </div>
          <div className="text-xs text-gray-600">Carbs</div>
        </div>
        <div className="text-center">
          <div className="nutrition-badge nutrition-fat mb-1">
            {formatNutritionValue(food.fat)}g
          </div>
          <div className="text-xs text-gray-600">Fat</div>
        </div>
      </div>

      {food.fiber > 0 && (
        <div className="mb-3 p-2 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center space-x-2 text-sm text-green-800">
            <Tag className="w-4 h-4" />
            <span>Fiber: {formatNutritionValue(food.fiber)}g</span>
          </div>
        </div>
      )}

      {food.scientific_name && (
        <div className="mb-3 p-2 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-2 text-sm text-blue-800">
            <Info className="w-4 h-4" />
            <span className="italic">{food.scientific_name}</span>
          </div>
        </div>
      )}

      {food.languages && food.languages.length > 0 && (
        <div className="text-xs text-gray-600">
          <div className="font-medium text-gray-700 mb-1">Available in:</div>
          <div className="flex flex-wrap gap-1">
            {food.languages.split(';').slice(0, 3).map((lang, index) => (
              <span key={index} className="bg-gray-100 px-2 py-1 rounded text-xs">
                {lang.trim()}
              </span>
            ))}
            {food.languages.split(';').length > 3 && (
              <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                +{food.languages.split(';').length - 3} more
              </span>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Code: {food.code}</span>
          {food.region > 0 && <span>Region: {food.region}</span>}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
