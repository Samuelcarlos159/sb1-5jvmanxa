import React from 'react';
import { suppliers } from '../../data/suppliers';
import { ExternalLink, Star, CheckCircle } from 'lucide-react';

export function SuppliersList() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          🛍️ Lista de Fornecedores Exclusivos
        </h1>
        <p className="text-lg text-gray-600">
          Fornecedores cuidadosamente selecionados com os melhores preços e qualidade
        </p>
      </div>

      <div className="space-y-6">
        {suppliers.map((supplier) => (
          <div 
            key={supplier.id}
            className={`
              bg-white rounded-xl shadow-sm border hover:shadow-lg transition-all duration-300 overflow-hidden
              ${supplier.featured ? 'ring-2' : ''}
            `}
            style={{ 
              borderColor: '#E3B6C6',
              ringColor: supplier.featured ? '#C252BA' : 'transparent'
            }}
          >
            <div className="p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1 mb-6 lg:mb-0 lg:mr-8">
                  <div className="flex items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">
                      {supplier.name}
                    </h2>
                    {supplier.featured && (
                      <div className="ml-3 flex items-center">
                        <Star className="w-5 h-5 mr-1" style={{ color: '#C252BA' }} />
                        <span className="text-sm font-medium" style={{ color: '#C252BA' }}>
                          Recomendado
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6">
                    {supplier.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {supplier.specialties.map((specialty, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2" style={{ color: '#C252BA' }} />
                        <span className="text-gray-700 text-sm">{specialty}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col space-y-3 lg:flex-shrink-0">
                  <a
                    href={supplier.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-all duration-200"
                    style={{ backgroundColor: '#C252BA' }}
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Visitar Site
                  </a>
                  
                  <button 
                    className="flex items-center justify-center px-6 py-3 rounded-lg border font-medium hover:bg-gray-50 transition-all duration-200"
                    style={{ borderColor: '#E3B6C6', color: '#C252BA' }}
                  >
                    Ver Produtos
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div 
        className="mt-8 rounded-xl p-6 lg:p-8 text-white"
        style={{ backgroundColor: '#C252BA' }}
      >
        <h2 className="text-2xl font-bold mb-4">
          💡 Dicas para Compras Inteligentes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">🔍 Pesquise Preços</h3>
            <p className="opacity-90 text-sm">
              Compare preços entre fornecedores antes de comprar. Pequenas diferenças fazem grande impacto no lucro final.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">📦 Compre em Quantidade</h3>
            <p className="opacity-90 text-sm">
              Compras maiores resultam em preços melhores. Calcule seu consumo mensal para otimizar pedidos.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">🤝 Negocie Prazos</h3>
            <p className="opacity-90 text-sm">
              Muitos fornecedores oferecem parcelamento. Use isso a seu favor para manter o fluxo de caixa.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">⭐ Avalie Qualidade</h3>
            <p className="opacity-90 text-sm">
              O preço mais baixo nem sempre é a melhor opção. Qualidade superior gera produtos melhores e clientes satisfeitos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}