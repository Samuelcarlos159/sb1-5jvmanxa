export interface Supplier {
  id: string;
  name: string;
  description: string;
  specialties: string[];
  website: string;
  icon: string;
  featured?: boolean;
}

export const suppliers: Supplier[] = [
  {
    id: 'mercado-livre',
    name: '🛒 Mercado Livre',
    description: 'Grande variedade de insumos, moldes e kits completos para iniciantes.',
    specialties: [
      'Bases glicerinadas de todas as marcas',
      'Moldes de silicone em diversos formatos',
      'Kits completos para iniciantes',
      'Essências e corantes básicos',
      'Embalagens e etiquetas',
      'Ferramentas e utensílios'
    ],
    website: 'https://lista.mercadolivre.com.br/saboaria-artesanal',
    icon: '🛒',
    featured: true
  },
  {
    id: 'aromas-do-rei',
    name: '🌿 Aromas do Rei',
    description: 'Bases glicerinadas, essências, corantes, pigmentos, embalagens e acessórios.',
    specialties: [
      'Bases glicerinadas premium importadas',
      'Essências concentradas exclusivas',
      'Corantes líquidos e em pó',
      'Pigmentos minerais',
      'Embalagens sofisticadas',
      'Acessórios profissionais'
    ],
    website: 'https://aromasdorei.com.br',
    icon: '🌿',
    featured: true
  },
  {
    id: 'peter-paiva',
    name: '✨ Peter Paiva',
    description: 'Essências exclusivas, bases glicerinadas, moldes, kits e cursos.',
    specialties: [
      'Essências importadas exclusivas',
      'Bases glicerinadas premium',
      'Moldes artesanais únicos',
      'Kits temáticos especiais',
      'Cursos e workshops',
      'Consultoria personalizada'
    ],
    website: 'https://peterpaiva.com.br',
    icon: '✨',
    featured: true
  },
  {
    id: 'atacado-beija-flor',
    name: '🕊 Atacado Beija-Flor',
    description: 'Especializado em atacado: parafina, corantes, moldes, essências, embalagens.',
    specialties: [
      'Compras em grande quantidade',
      'Parafina e ceras especiais',
      'Corantes profissionais',
      'Moldes para produção em massa',
      'Essências concentradas',
      'Embalagens atacado'
    ],
    website: 'https://atacadobeijaflor.com.br',
    icon: '🕊',
    featured: false
  }
];