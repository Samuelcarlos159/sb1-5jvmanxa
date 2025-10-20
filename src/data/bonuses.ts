export interface Bonus {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  content: string[];
  downloadUrl?: string;
}

export const bonuses: Bonus[] = [
  {
    id: 'receita-multiuso',
    title: '🧼 Receita Extra – Multiuso de Limão',
    description: 'Receita artesanal para limpeza natural e eficiente',
    icon: '🧼',
    image: '/images/Lemon.jpg',
    content: [
      'Ingredientes: 500ml de álcool 70%, casca de 5 limões, 200ml de água, 2 colheres de bicarbonato',
      'Modo de preparo: Deixe as cascas no álcool por 7 dias, coe e adicione água e bicarbonato',
      'Rendimento: 1 litro de multiuso concentrado',
      'Custo de produção: R$ 3,50 por litro',
      'Preço sugerido: R$ 15,00 - R$ 25,00',
      'Uso: Diluir 1:3 com água para limpeza geral'
    ],
    downloadUrl: '#'
  },
  {
    id: 'planner-producao',
    title: '📅 Planner Semanal de Produção',
    description: 'Layout em tabela para organização das produções semanais',
    icon: '📅',
    image: '/images/Gemini_Generated_Image_lfnlyslfnlyslfnl.png',
    content: [
      'Planejamento semanal de produção',
      'Controle de estoque de materiais',
      'Agenda de entregas e vendas',
      'Calculadora de lucros semanais',
      'Template editável para impressão',
      'Versão digital para celular'
    ],
    downloadUrl: '#'
  },
  {
    id: 'guia-fotografico',
    title: '📸 Guia Fotográfico para Vender Mais',
    description: 'Truques simples para tirar fotos atrativas dos seus sabonetes usando o celular',
    icon: '📸',
    image: '/images/Gemini_Generated_Image_1lrl1g1lrl1g1lrl.png',
    content: [
      '15 poses diferentes para sabonetes',
      'Configurações de câmera do celular',
      'Iluminação natural ideal',
      'Fundos e cenários caseiros',
      'Edição básica com apps gratuitos',
      'Templates para redes sociais',
      'Dicas de styling e composição'
    ],
    downloadUrl: '/bonuses/📸 GUIA FOTOGRÁFICO AVANÇADO E DIDÁTICO_ SABONETES QUE VENDEM COM O CELULAR.pdf'
  }
];