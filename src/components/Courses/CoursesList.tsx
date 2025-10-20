import React from 'react';
import { Clock, Sparkles } from 'lucide-react';

export function CoursesList() {
  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #F5B5D3 0%, #EFAAC9 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Amplie Sua Linha Artesanal
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium leading-relaxed">
            Descubra novos produtos fáceis de produzir e que combinam perfeitamente com seus sabonetes
          </p>
        </div>

        <div className="flex items-center justify-center min-h-[400px]">
          <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Clock className="w-24 h-24" style={{ color: '#E91E8C' }} />
                <Sparkles className="w-8 h-8 absolute -top-2 -right-2" style={{ color: '#C252BA' }} />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Em Breve
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed">
              Estamos preparando cursos incríveis para você expandir ainda mais seu negócio artesanal.
              Fique atenta às novidades!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
