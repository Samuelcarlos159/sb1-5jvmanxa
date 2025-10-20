import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
import { ActiveSection } from './Dashboard';

interface DashboardHomeProps {
  setActiveSection: (section: ActiveSection) => void;
}

export function DashboardHome({ setActiveSection }: DashboardHomeProps) {
  const mainCards = [
    {
      title: 'Minhas Receitas',
      image: '/images/Gemini_Generated_Image_quk9oquk9oquk9oq.png',
      buttonText: 'Acessar Conteúdo',
      buttonIcon: Download,
      action: () => setActiveSection('recipes'),
    },
    {
      title: 'Meus Bônus',
      image: '/images/Gemini_Generated_Image_alwiy9alwiy9alwi.png',
      buttonText: 'Acessar Conteúdo',
      buttonIcon: Download,
      action: () => setActiveSection('bonuses'),
    },
    {
      title: 'Também vou gostar',
      image: '/images/Gemini_Generated_Image_3w5wfp3w5wfp3w5w.png',
      buttonText: 'Quero Descobrir',
      buttonIcon: ArrowRight,
      action: () => setActiveSection('courses'),
    },
  ];

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: 'linear-gradient(180deg, #F5B5D3 0%, #EFAAC9 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
            Bem-vinda ao seu Conteúdo Exclusivo
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {mainCards.map((card, index) => {
            const ButtonIcon = card.buttonIcon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                    {card.title}
                  </h2>

                  <button
                    onClick={card.action}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold hover:opacity-90 transition-all duration-200"
                    style={{ backgroundColor: '#E91E8C' }}
                  >
                    <ButtonIcon className="w-5 h-5" />
                    {card.buttonText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}