import React from 'react';
import { useState } from 'react';
import { recipes } from '../../data/recipes';
import { RecipeCard } from './RecipeCard';
import { RecipeDetail } from './RecipeDetail';
import { Recipe } from '../../data/recipes';
import { Download } from 'lucide-react';

export function RecipesList() {
  const allRecipes = recipes;
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  if (selectedRecipe) {
    return (
      <RecipeDetail 
        recipe={selectedRecipe} 
        onBack={() => setSelectedRecipe(null)} 
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="mb-8 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
            📘 Minhas Receitas
          </h1>
          <p className="text-lg text-gray-600">
            20 receitas exclusivas de sabonetes artesanais lucrativos com vídeos complementares
          </p>
        </div>
        <a
          href="https://docs.google.com/document/d/1csiiGeRC4xcVycRHOW07loqOXSUBD64EGhpuv9MJKD4/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
        >
          <Download className="w-5 h-5" />
          Baixar Material Completo
        </a>
      </div>

      <div className="mb-8 bg-white rounded-2xl shadow-lg p-6 border" style={{ borderColor: '#E3B6C6' }}>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          🛠️ Utensílios Necessários para Produção
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: '#FCF7F9' }}>
                <th className="text-left p-3 font-semibold text-gray-800">Utensílio</th>
                <th className="text-left p-3 font-semibold text-gray-800">Finalidade</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Panelas ou recipientes para banho-maria</td>
                <td className="p-3 text-gray-600">Para derreter manteigas e óleos sem queimar</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Colheres e espátulas de silicone</td>
                <td className="p-3 text-gray-600">Resistentes ao calor, para mexer e misturar bem</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Formas de silicone ou acrílico</td>
                <td className="p-3 text-gray-600">Para moldar os sabonetes. Podem ser pequenas ou grandes</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Balança de precisão</td>
                <td className="p-3 text-gray-600">Fundamental para pesar óleos, manteigas, soda cáustica e outros ingredientes com precisão</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Termômetro</td>
                <td className="p-3 text-gray-600">Para controlar a temperatura da mistura, especialmente se fizer sabonete de glicerina ou cold process</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Liquidificador de mão ou mixer</td>
                <td className="p-3 text-gray-600">Se for fazer cold process, ajuda a acelerar a emulsificação da mistura</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Luvas e óculos de proteção</td>
                <td className="p-3 text-gray-600">Obrigatórios se for usar soda cáustica (saponificação a frio)</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Papel manteiga ou filme plástico</td>
                <td className="p-3 text-gray-600">Ajuda a desenformar e proteger os sabonetes</td>
              </tr>
              <tr className="border-t" style={{ borderColor: '#E3B6C6' }}>
                <td className="p-3 font-medium text-gray-700">Frascos medidores</td>
                <td className="p-3 text-gray-600">Para líquidos como óleos e essências</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {allRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onClick={() => setSelectedRecipe(recipe)}
          />
        ))}
      </section>
    </div>
  );
}