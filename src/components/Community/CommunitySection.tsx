import React from 'react';
import { MessageCircle, Users, Heart, Sparkles, ExternalLink } from 'lucide-react';

export function CommunitySection() {
  const communityFeatures = [
    {
      icon: MessageCircle,
      title: 'Suporte Direto',
      description: 'Tire dúvidas sobre receitas e técnicas com outras empreendedoras'
    },
    {
      icon: Users,
      title: 'Networking',
      description: 'Conecte-se com mulheres que compartilham a mesma paixão'
    },
    {
      icon: Heart,
      title: 'Motivação Diária',
      description: 'Receba inspiração e celebre suas conquistas com a comunidade'
    },
    {
      icon: Sparkles,
      title: 'Dicas Exclusivas',
      description: 'Compartilhe e receba dicas valiosas de vendas e produção'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          📞 Comunidade WhatsApp
        </h1>
        <p className="text-lg text-gray-600">
          Junte-se a centenas de empreendedoras apaixonadas por saboaria artesanal
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border" style={{ borderColor: '#E3B6C6' }}>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
            style={{ backgroundColor: '#E3B6C6' }}
          >
            <Users className="w-6 h-6" style={{ color: '#C252BA' }} />
          </div>
          <p className="text-2xl font-bold text-gray-800">450+</p>
          <p className="text-sm text-gray-600">Membros Ativas</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border" style={{ borderColor: '#E3B6C6' }}>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
            style={{ backgroundColor: '#E3B6C6' }}
          >
            <MessageCircle className="w-6 h-6" style={{ color: '#C252BA' }} />
          </div>
          <p className="text-2xl font-bold text-gray-800">200+</p>
          <p className="text-sm text-gray-600">Mensagens/Dia</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border" style={{ borderColor: '#E3B6C6' }}>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
            style={{ backgroundColor: '#E3B6C6' }}
          >
            <Heart className="w-6 h-6" style={{ color: '#C252BA' }} />
          </div>
          <p className="text-2xl font-bold text-gray-800">98%</p>
          <p className="text-sm text-gray-600">Satisfação</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 text-center shadow-sm border" style={{ borderColor: '#E3B6C6' }}>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
            style={{ backgroundColor: '#E3B6C6' }}
          >
            <Sparkles className="w-6 h-6" style={{ color: '#C252BA' }} />
          </div>
          <p className="text-2xl font-bold text-gray-800">24/7</p>
          <p className="text-sm text-gray-600">Suporte</p>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {communityFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-lg transition-all duration-300"
              style={{ borderColor: '#E3B6C6' }}
            >
              <div className="flex items-start">
                <div 
                  className="p-3 rounded-lg mr-4 flex-shrink-0"
                  style={{ backgroundColor: '#E3B6C6' }}
                >
                  <Icon className="w-6 h-6" style={{ color: '#C252BA' }} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* WhatsApp CTA */}
      <div 
        className="rounded-xl p-6 lg:p-8 text-white text-center"
        style={{ backgroundColor: '#C252BA' }}
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            🚀 Pronta para se conectar?
          </h2>
          <p className="text-lg opacity-90 mb-6">
            Entre na nossa comunidade exclusiva no WhatsApp e comece a fazer parte de uma rede de mulheres empreendedoras que estão transformando suas vidas através da saboaria artesanal.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5511999999999?text=Olá! Quero entrar na comunidade de saboaria artesanal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-green-500 text-white px-8 py-4 rounded-lg font-medium hover:bg-green-600 transition-colors duration-200"
            >
              <MessageCircle className="w-6 h-6 mr-2" />
              Entrar na Comunidade
            </a>
            
            <button className="inline-flex items-center justify-center border border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:bg-opacity-10 transition-colors duration-200">
              <ExternalLink className="w-6 h-6 mr-2" />
              Convidar Amigas
            </button>
          </div>
          
          <p className="text-sm opacity-75 mt-4">
            Mais de 450 empreendedoras já fazem parte! 💪
          </p>
        </div>
      </div>

      {/* Testimonials */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            name: 'Ana Paula',
            text: 'A comunidade me ajudou muito! Já faturei R$ 3.000 no primeiro mês.',
            city: 'São Paulo'
          },
          {
            name: 'Carla Santos',
            text: 'As dicas de precificação aumentaram minha margem de lucro em 40%.',
            city: 'Rio de Janeiro'
          },
          {
            name: 'Márcia Lima',
            text: 'Encontrei aqui as melhores receitas e fornecedores. Recomendo!',
            city: 'Belo Horizonte'
          }
        ].map((testimonial, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl p-6 shadow-sm border"
            style={{ borderColor: '#E3B6C6' }}
          >
            <div className="flex items-center mb-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center mr-3"
                style={{ backgroundColor: '#E3B6C6' }}
              >
                <span className="font-bold" style={{ color: '#C252BA' }}>
                  {testimonial.name[0]}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.city}</p>
              </div>
            </div>
            <p className="text-gray-700 italic">
              "{testimonial.text}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}