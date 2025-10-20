import React from 'react';
import { ArrowLeft, Clock, Users, TrendingUp, DollarSign, Package } from 'lucide-react';
import { Recipe } from '../../data/recipes';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
}

export function RecipeDetail({ recipe, onBack }: RecipeDetailProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center mb-6 text-gray-600 hover:text-gray-800 transition-colors duration-200"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Voltar às receitas
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2 text-gray-800">
              {recipe.name}
            </h1>
            <p className="text-lg text-gray-600">
              {recipe.description}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#FCF7F9' }}>
              <Clock className="w-6 h-6 mx-auto mb-2" style={{ color: '#C252BA' }} />
              <p className="text-sm text-gray-600">Tempo</p>
              <p className="font-semibold text-gray-800">{recipe.time}</p>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#FCF7F9' }}>
              <Users className="w-6 h-6 mx-auto mb-2" style={{ color: '#C252BA' }} />
              <p className="text-sm text-gray-600">Rendimento</p>
              <p className="font-semibold text-gray-800">{recipe.yield}</p>
            </div>
            <div className="text-center p-4 rounded-lg col-span-2 lg:col-span-1" style={{ backgroundColor: '#FCF7F9' }}>
              <TrendingUp className="w-6 h-6 mx-auto mb-2" style={{ color: '#C252BA' }} />
              <p className="text-sm text-gray-600">Lucratividade</p>
              <p className="font-semibold text-gray-800">{recipe.profitability}</p>
            </div>
          </div>

          {/* Video */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              🎥 Vídeo Tutorial
            </h2>
            <div className="p-6 rounded-xl border-2 border-dashed text-center" style={{ borderColor: '#E3B6C6', backgroundColor: '#FCF7F9' }}>
              <button
                className="inline-flex items-center px-6 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-200"
                style={{ backgroundColor: '#C252BA' }}
              >
                ▶ Assistir Tutorial
              </button>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              🧪 Ingredientes
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recipe.ingredients.map((ingredient, index) => (
                <div 
                  key={index}
                  className="flex items-center p-3 rounded-lg"
                  style={{ backgroundColor: '#FCF7F9' }}
                >
                  <div 
                    className="w-2 h-2 rounded-full mr-3"
                    style={{ backgroundColor: '#C252BA' }}
                  />
                  <span className="text-gray-700">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              👩‍🍳 Modo de Preparo
            </h2>
            <div className="space-y-4">
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className="flex">
                  <div 
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold mr-4"
                    style={{ backgroundColor: '#C252BA' }}
                  >
                    {index + 1}
                  </div>
                  <p className="text-gray-700 pt-1">{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Tips */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <DollarSign className="w-6 h-6 mr-2" style={{ color: '#C252BA' }} />
              Dicas de Precificação
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recipe.pricingTips.map((tip, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-lg border"
                  style={{ 
                    backgroundColor: '#FCF7F9',
                    borderColor: '#E3B6C6'
                  }}
                >
                  <p className="text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging Tips */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Package className="w-6 h-6 mr-2" style={{ color: '#C252BA' }} />
              Dicas de Embalagem
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recipe.packagingTips.map((tip, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-lg border"
                  style={{ 
                    backgroundColor: '#FCF7F9',
                    borderColor: '#E3B6C6'
                  }}
                >
                  <p className="text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}