import React from 'react';
import { bonuses } from '../../data/bonuses';
import { ExternalLink, Sparkles } from 'lucide-react';

export function BonusesList() {
  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #F5B5D3 0%, #EFAAC9 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8" />
            Produtos que Você Também Vai Amar
            <Sparkles className="w-8 h-8" />
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Descubra nossa seleção especial de cursos e receitas para expandir ainda mais seus conhecimentos culinários
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {bonuses.map((bonus) => (
            <div
              key={bonus.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={bonus.image}
                  alt={bonus.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
                  {bonus.title.replace(/🧼|📅|📸|🍟/g, '').trim()}
                </h3>

                <button
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-200 mt-4"
                  style={{ backgroundColor: '#E91E8C' }}
                >
                  <ExternalLink className="w-5 h-5" />
                  Ver Produto
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}