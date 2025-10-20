import React from 'react';
import { Play } from 'lucide-react';
import { Recipe } from '../../data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  const getProfitabilityColor = (profitability: string) => {
    switch (profitability) {
      case 'Muito Alta':
        return '#10B981'; // green-500
      case 'Alta':
        return '#C252BA'; // brand purple
      case 'Média':
        return '#F59E0B'; // amber-500
      default:
        return '#6B7280'; // gray-500
    }
  };

  return (
    <div 
      className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border cursor-pointer" 
      style={{ borderColor: '#E3B6C6' }}
      onClick={onClick}
    >
      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2 text-gray-800">{recipe.name}</h2>
          </div>
          <div 
            className="px-3 py-1 rounded-full text-xs font-medium text-white ml-4"
            style={{ backgroundColor: getProfitabilityColor(recipe.profitability) }}
          >
            {recipe.profitability}
          </div>
        </div>
        <p className="text-gray-600 mb-6">{recipe.description}</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#FCF7F9' }}>
            <p className="text-xs text-gray-500 mb-1">Tempo</p>
            <p className="font-semibold text-gray-800">{recipe.time}</p>
          </div>
          <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#FCF7F9' }}>
            <p className="text-xs text-gray-500 mb-1">Rendimento</p>
            <p className="font-semibold text-gray-800">{recipe.yield}</p>
          </div>
          <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#FCF7F9' }}>
            <p className="text-xs text-gray-500 mb-1">Lucro</p>
            <p className="font-semibold text-gray-800">{recipe.profitability}</p>
          </div>
        </div>

        {/* Click to view details */}
        <div className="text-center mb-4">
          <p className="text-sm text-gray-500">
            Clique para ver ingredientes e modo de preparo
          </p>
        </div>

        {/* Video Tutorial Button */}
        <div className="border-2 border-dashed p-4 rounded-xl" style={{ borderColor: '#E3B6C6', backgroundColor: '#FCF7F9' }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              🎬 Vídeo Tutorial
            </h3>
          </div>
          <button
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center w-full text-white font-semibold px-4 py-3 rounded-lg shadow hover:opacity-90 transition-all duration-200"
            style={{ backgroundColor: '#C252BA' }}
          >
            <Play className="w-5 h-5 mr-2" />
            Assistir Tutorial
          </button>
        </div>
      </div>
    </div>
  );
}