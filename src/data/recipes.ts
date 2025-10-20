export interface Recipe {
  id: string;
  slug: string;
  name: string;
  description: string;
  time: string;
  yield: string;
  profitability: 'Alta' | 'Média' | 'Muito Alta';
  ingredients: string[];
  instructions: string[];
  pricingTips: string[];
  packagingTips: string[];
  youtubeId: string;
  image: string;
}

export const recipes: Recipe[] = [
  {
    id: 'mel-aveia',
    slug: 'sabonete-mel-aveia',
    name: 'Sabonete de Mel e Aveia',
    description: 'Hidratante e perfeito para peles sensíveis',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-mel-aveia.jpg',
    youtubeId: 'dwCilzqUfHc',
    ingredients: [
      '300g de base glicerinada transparente',
      '2 colheres de sopa de mel puro',
      '3 colheres de sopa de aveia em flocos finos',
      '10 gotas de essência de mel',
      '5 gotas de corante amarelo',
      'Moldes de silicone'
    ],
    instructions: [
      'Derreta a base glicerinada em banho-maria ou microondas',
      'Retire do fogo e deixe esfriar por 2 minutos',
      'Adicione o mel e misture bem',
      'Acrescente a essência de mel e o corante',
      'Adicione a aveia em flocos e misture delicadamente',
      'Despeje nos moldes e aguarde secar por 2-3 horas',
      'Desenforme e deixe curar por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,50',
      'Preço sugerido: R$ 8,00 - R$ 12,00',
      'Margem de lucro: 220% - 380%',
      'Posicione como produto natural e orgânico'
    ],
    packagingTips: [
      'Use papel kraft com lacre transparente',
      'Adicione etiqueta com ingredientes naturais',
      'Destaque as propriedades hidratantes',
      'Sugira uso para peles sensíveis'
    ]
  },
  {
    id: 'lavanda',
    slug: 'sabonete-lavanda',
    name: 'Sabonete de Lavanda',
    description: 'Relaxante e aromático, ideal para o banho noturno',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-lavanda.jpg',
    youtubeId: '_lzAZR3EWNI',
    ingredients: [
      '300g de base glicerinada branca',
      '15 gotas de óleo essencial de lavanda',
      '1 colher de sopa de flores de lavanda secas',
      '3 gotas de corante roxo',
      'Moldes de silicone'
    ],
    instructions: [
      'Derreta a base glicerinada cuidadosamente',
      'Deixe esfriar ligeiramente',
      'Adicione o óleo essencial de lavanda',
      'Coloque algumas gotas de corante roxo',
      'Misture as flores de lavanda secas',
      'Despeje nos moldes uniformemente',
      'Aguarde secar completamente'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,00',
      'Preço sugerido: R$ 10,00 - R$ 15,00',
      'Margem de lucro: 233% - 400%',
      'Foque no aspecto relaxante e terapêutico'
    ],
    packagingTips: [
      'Embalagem roxa com detalhes em branco',
      'Destaque propriedades aromaterápicas',
      'Sugira uso antes de dormir',
      'Adicione sachê de lavanda junto'
    ]
  },
  {
    id: 'rosa-mosqueta',
    slug: 'sabonete-rosa-mosqueta',
    name: 'Sabonete de Rosa Mosqueta',
    description: 'Anti-idade natural com propriedades regenerativas',
    time: '50 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Muito Alta',
    image: '/images/sabonete-rosa-mosqueta.jpg',
    youtubeId: 'LHe06-YIX1E',
    ingredients: [
      '300g de base glicerinada branca',
      '2 colheres de sopa de óleo de rosa mosqueta',
      '10 gotas de essência de rosas',
      '5 gotas de corante rosa',
      '1 colher de café de vitamina E',
      'Pétalas de rosa secas para decoração'
    ],
    instructions: [
      'Derreta a base glicerinada em temperatura baixa',
      'Adicione o óleo de rosa mosqueta quando morno',
      'Incorpore a vitamina E',
      'Adicione a essência e o corante rosa',
      'Despeje metade nos moldes',
      'Adicione pétalas de rosa',
      'Complete com o restante da mistura',
      'Cure por 48 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 4,50',
      'Preço sugerido: R$ 15,00 - R$ 25,00',
      'Margem de lucro: 233% - 455%',
      'Posicione como produto premium anti-idade'
    ],
    packagingTips: [
      'Embalagem sofisticada em tons rosé',
      'Destaque propriedades anti-idade',
      'Use termos como "regenerativo" e "premium"',
      'Inclua certificado de autenticidade'
    ]
  },
  {
    id: 'pepino',
    slug: 'sabonete-pepino',
    name: 'Sabonete de Pepino',
    description: 'Hidratante e calmante',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-pepino.jpg',
    youtubeId: 'hzHqla6FQ5c',
    ingredients: [
      '300g de base glicerinada transparente',
      '4 colheres de sopa de suco de pepino',
      '1 colher de sopa de óleo de pepino',
      '10 gotas de essência de pepino',
      '4 gotas de corante verde claro'
    ],
    instructions: [
      'Extraia o suco de pepino fresco',
      'Derreta a base glicerinada',
      'Adicione o suco de pepino',
      'Incorpore o óleo de pepino',
      'Adicione essência e corante',
      'Misture delicadamente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,50',
      'Preço sugerido: R$ 8,50 - R$ 13,00',
      'Margem de lucro: 240% - 420%',
      'Destaque frescor e hidratação'
    ],
    packagingTips: [
      'Embalagem verde água',
      'Destaque propriedades refrescantes',
      'Use imagem de pepino cortado',
      'Sugira uso no verão'
    ]
  },
  {
    id: 'vitamina-e',
    slug: 'sabonete-vitamina-e',
    name: 'Sabonete de Vitamina E',
    description: 'Anti-idade e nutritivo',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-vitamina-e.jpg',
    youtubeId: 'JGBwPjxr7lg',
    ingredients: [
      '300g de base glicerinada branca',
      '2 colheres de sopa de óleo de vitamina E',
      '1 colher de sopa de óleo de amêndoas',
      '10 gotas de essência de amêndoas',
      '3 gotas de corante amarelo suave'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o óleo de vitamina E',
      'Incorpore o óleo de amêndoas',
      'Adicione a essência',
      'Coloque o corante amarelo',
      'Misture uniformemente',
      'Despeje e aguarde secar'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 4,00',
      'Preço sugerido: R$ 14,00 - R$ 22,00',
      'Margem de lucro: 250% - 450%',
      'Posicione como premium anti-idade'
    ],
    packagingTips: [
      'Embalagem sofisticada dourada',
      'Destaque vitamina E no rótulo',
      'Use termos como "anti-idade" e "nutritivo"',
      'Sugira uso diário'
    ]
  },
  {
    id: 'carvao-ativado',
    slug: 'sabonete-carvao-ativado',
    name: 'Sabonete de Carvão Ativado',
    description: 'Desintoxicante para peles acneicas',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-carvao-ativado.jpg',
    youtubeId: 'oyFQVZ2h0V8',
    ingredients: [
      '300g de base glicerinada branca',
      '2 colheres de sopa de carvão ativado em pó',
      '1 colher de sopa de óleo de tea tree',
      '10 gotas de essência de eucalipto',
      'Moldes de silicone pretos'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Misture o carvão ativado gradualmente',
      'Adicione o óleo de tea tree',
      'Incorpore a essência de eucalipto',
      'Misture até obter cor preta uniforme',
      'Despeje nos moldes',
      'Cure por 24-48 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,70',
      'Preço sugerido: R$ 12,00 - R$ 18,00',
      'Margem de lucro: 224% - 386%',
      'Destaque ação desintoxicante'
    ],
    packagingTips: [
      'Embalagem preta minimalista',
      'Destaque ação detox',
      'Use termos como "purificante" e "detox"',
      'Sugira para peles oleosas'
    ]
  },
  {
    id: 'argila-verde',
    slug: 'sabonete-argila-verde',
    name: 'Sabonete de Argila Verde',
    description: 'Purificante para peles oleosas',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-argila-verde.jpg',
    youtubeId: 'kl6rsi7twWU',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de argila verde',
      '1 colher de sopa de óleo de melaleuca',
      '10 gotas de essência de eucalipto',
      '5 gotas de corante verde'
    ],
    instructions: [
      'Misture a argila verde com um pouco de água',
      'Derreta a base glicerinada',
      'Adicione a pasta de argila mexendo bem',
      'Incorpore o óleo de melaleuca',
      'Adicione essência e corante',
      'Despeje rapidamente nos moldes',
      'Deixe secar por 4 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,70',
      'Preço sugerido: R$ 9,00 - R$ 15,00',
      'Margem de lucro: 233% - 455%',
      'Destaque ação purificante'
    ],
    packagingTips: [
      'Embalagem verde com design clean',
      'Destaque para peles oleosas',
      'Use termos como "detox" e "purificante"',
      'Sugira uso 2-3 vezes por semana'
    ]
  },
  {
    id: 'argila-branca',
    slug: 'sabonete-argila-branca',
    name: 'Sabonete de Argila Branca',
    description: 'Suave e purificante para peles sensíveis',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-argila-branca.jpg',
    youtubeId: 'H_bGNZn8oWs',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de argila branca',
      '1 colher de sopa de óleo de amêndoas',
      '10 gotas de essência de talco',
      '2 gotas de corante branco perolado'
    ],
    instructions: [
      'Misture a argila branca com óleo de amêndoas',
      'Derreta a base glicerinada',
      'Adicione a mistura de argila',
      'Incorpore a essência de talco',
      'Adicione o corante perolado',
      'Misture suavemente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,60',
      'Preço sugerido: R$ 9,00 - R$ 14,00',
      'Margem de lucro: 246% - 438%',
      'Destaque suavidade para peles sensíveis'
    ],
    packagingTips: [
      'Embalagem branca minimalista',
      'Destaque pureza e suavidade',
      'Use design clean e elegante',
      'Sugira para peles delicadas'
    ]
  },
  {
    id: 'argila-vermelha',
    slug: 'sabonete-argila-vermelha',
    name: 'Sabonete de Argila Vermelha',
    description: 'Revitalizante e estimulante da circulação',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-argila-vermelha.jpg',
    youtubeId: 'kl6rsi7twWU',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de argila vermelha',
      '1 colher de sopa de óleo de rosa mosqueta',
      '10 gotas de essência de rosas',
      '5 gotas de corante vermelho'
    ],
    instructions: [
      'Misture a argila vermelha com óleo',
      'Derreta a base glicerinada',
      'Adicione a mistura de argila',
      'Incorpore a essência de rosas',
      'Adicione o corante vermelho',
      'Misture uniformemente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,20',
      'Preço sugerido: R$ 11,00 - R$ 17,00',
      'Margem de lucro: 244% - 431%',
      'Destaque estimulação da circulação'
    ],
    packagingTips: [
      'Embalagem vermelha elegante',
      'Destaque propriedades revitalizantes',
      'Use design energético',
      'Sugira uso matinal'
    ]
  },
  {
    id: 'coco',
    slug: 'sabonete-coco',
    name: 'Sabonete de Coco',
    description: 'Hidratante tropical com aroma refrescante',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-coco.jpg',
    youtubeId: 'kJQP7kiw5Fk',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de óleo de coco',
      '2 colheres de sopa de coco ralado',
      '12 gotas de essência de coco',
      '3 gotas de corante branco perolado'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o óleo de coco ainda quente',
      'Incorpore a essência de coco',
      'Adicione o corante perolado',
      'Misture o coco ralado por último',
      'Despeje nos moldes rapidamente',
      'Deixe secar por 3-4 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,80',
      'Preço sugerido: R$ 9,00 - R$ 14,00',
      'Margem de lucro: 221% - 400%',
      'Foque no aspecto tropical e hidratante'
    ],
    packagingTips: [
      'Use cores claras e tropicais',
      'Destaque propriedades hidratantes',
      'Adicione desenho de coqueiro',
      'Sugira uso no verão'
    ]
  },
  {
    id: 'ervas-finas',
    slug: 'sabonete-ervas-finas',
    name: 'Sabonete de Ervas Finas',
    description: 'Blend aromático de ervas medicinais',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-ervas-finas.jpg',
    youtubeId: 'JGwWNGJdvx8',
    ingredients: [
      '300g de base glicerinada branca',
      '1 colher de sopa de alecrim seco',
      '1 colher de sopa de tomilho seco',
      '1 colher de sopa de manjericão seco',
      '15 gotas de blend de óleos essenciais',
      '4 gotas de corante verde'
    ],
    instructions: [
      'Misture todas as ervas secas',
      'Derreta a base glicerinada',
      'Adicione o blend de óleos essenciais',
      'Incorpore o corante verde',
      'Misture as ervas delicadamente',
      'Despeje nos moldes',
      'Cure por 48 horas para intensificar aroma'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,40',
      'Preço sugerido: R$ 12,00 - R$ 18,00',
      'Margem de lucro: 253% - 429%',
      'Destaque blend exclusivo de ervas'
    ],
    packagingTips: [
      'Embalagem verde natural',
      'Destaque ervas medicinais',
      'Use design rústico elegante',
      'Posicione como aromaterápico'
    ]
  },
  {
    id: 'camomila',
    slug: 'sabonete-camomila',
    name: 'Sabonete de Camomila',
    description: 'Calmante e suave para peles irritadas',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-camomila.jpg',
    youtubeId: 'L0MK-zUwNJY',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de chá de camomila concentrado',
      '1 colher de sopa de flores de camomila secas',
      '12 gotas de óleo essencial de camomila',
      '3 gotas de corante amarelo suave'
    ],
    instructions: [
      'Prepare o chá de camomila concentrado e deixe esfriar',
      'Derreta a base glicerinada',
      'Adicione o chá de camomila frio',
      'Incorpore o óleo essencial',
      'Adicione o corante amarelo',
      'Misture as flores secas',
      'Despeje e aguarde secar'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,20',
      'Preço sugerido: R$ 11,00 - R$ 16,00',
      'Margem de lucro: 244% - 400%',
      'Posicione como produto terapêutico'
    ],
    packagingTips: [
      'Cores suaves em amarelo e branco',
      'Destaque propriedades calmantes',
      'Adicione flores de camomila na decoração',
      'Sugira para peles sensíveis'
    ]
  },
  {
    id: 'cafe',
    slug: 'sabonete-cafe',
    name: 'Sabonete de Café',
    description: 'Esfoliante energizante para renovação da pele',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-cafe.jpg',
    youtubeId: 'L_jWHffIx5E',
    ingredients: [
      '300g de base glicerinada branca',
      '4 colheres de sopa de borra de café',
      '1 colher de sopa de óleo de café',
      '10 gotas de essência de café',
      '5 gotas de corante marrom'
    ],
    instructions: [
      'Prepare a borra de café bem seca',
      'Derreta a base glicerinada',
      'Adicione o óleo e a essência de café',
      'Incorpore o corante marrom',
      'Misture a borra de café uniformemente',
      'Despeje nos moldes com cuidado',
      'Cure por 24 horas antes de usar'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 1,90',
      'Preço sugerido: R$ 8,00 - R$ 13,00',
      'Margem de lucro: 321% - 584%',
      'Destaque o efeito esfoliante'
    ],
    packagingTips: [
      'Embalagem em tons terrosos',
      'Destaque propriedades esfoliantes',
      'Use imagens de grãos de café',
      'Sugira uso matinal energizante'
    ]
  },
  {
    id: 'limao-siciliano',
    slug: 'sabonete-limao-siciliano',
    name: 'Sabonete de Limão Siciliano',
    description: 'Refrescante e adstringente',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-limao-siciliano.jpg',
    youtubeId: 'dpgNxRVz_w4',
    ingredients: [
      '300g de base glicerinada transparente',
      '15 gotas de óleo essencial de limão siciliano',
      '2 colheres de sopa de raspas de limão',
      '1 colher de sopa de suco de limão',
      '5 gotas de corante amarelo'
    ],
    instructions: [
      'Prepare as raspas de limão frescas',
      'Derreta a base glicerinada',
      'Adicione o óleo essencial de limão',
      'Incorpore o suco de limão',
      'Adicione o corante amarelo',
      'Misture as raspas de limão',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,40',
      'Preço sugerido: R$ 8,50 - R$ 13,00',
      'Margem de lucro: 254% - 442%',
      'Destaque frescor cítrico'
    ],
    packagingTips: [
      'Embalagem amarela vibrante',
      'Destaque propriedades adstringentes',
      'Use fatias de limão na decoração',
      'Sugira uso matinal'
    ]
  },
  {
    id: 'hortela',
    slug: 'sabonete-hortela',
    name: 'Sabonete de Hortelã',
    description: 'Refrescante e revitalizante',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-hortela.jpg',
    youtubeId: 'hFZFjoX2cGg',
    ingredients: [
      '300g de base glicerinada transparente',
      '15 gotas de óleo essencial de hortelã',
      '2 colheres de sopa de folhas de hortelã secas',
      '5 gotas de corante verde',
      '1 colher de café de mentol cristal'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o óleo essencial de hortelã',
      'Incorpore o mentol cristal',
      'Adicione o corante verde',
      'Misture as folhas secas',
      'Despeje nos moldes',
      'Cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,40',
      'Preço sugerido: R$ 8,00 - R$ 12,00',
      'Margem de lucro: 233% - 400%',
      'Destaque efeito refrescante'
    ],
    packagingTips: [
      'Embalagem verde menta',
      'Destaque sensação refrescante',
      'Use folhas de hortelã na decoração',
      'Sugira uso em dias quentes'
    ]
  },
  {
    id: 'calendula',
    slug: 'sabonete-calendula',
    name: 'Sabonete de Calêndula',
    description: 'Cicatrizante e anti-inflamatório',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-calendula.jpg',
    youtubeId: 'Ks-_Mh1QhMc',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de óleo de calêndula',
      '2 colheres de sopa de flores de calêndula',
      '10 gotas de essência de calêndula',
      '5 gotas de corante laranja suave'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o óleo de calêndula',
      'Incorpore a essência',
      'Adicione o corante laranja',
      'Misture as flores de calêndula',
      'Despeje cuidadosamente',
      'Cure por 48 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,90',
      'Preço sugerido: R$ 13,00 - R$ 20,00',
      'Margem de lucro: 233% - 413%',
      'Destaque propriedades cicatrizantes'
    ],
    packagingTips: [
      'Embalagem laranja suave',
      'Destaque uso medicinal',
      'Use flores de calêndula na decoração',
      'Posicione como terapêutico'
    ]
  },
  {
    id: 'aloe-vera',
    slug: 'sabonete-aloe-vera',
    name: 'Sabonete de Aloe Vera',
    description: 'Hidratante intenso para peles ressecadas',
    time: '50 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-aloe-vera.jpg',
    youtubeId: 'Bey4XXJAqS8',
    ingredients: [
      '300g de base glicerinada transparente',
      '4 colheres de sopa de gel de aloe vera puro',
      '1 colher de sopa de óleo de aloe vera',
      '8 gotas de essência de aloe vera',
      '3 gotas de corante verde claro'
    ],
    instructions: [
      'Extraia o gel de aloe vera fresco',
      'Derreta a base glicerinada',
      'Adicione o gel de aloe vera',
      'Incorpore o óleo de aloe vera',
      'Adicione essência e corante',
      'Misture delicadamente',
      'Despeje e cure por 48 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,80',
      'Preço sugerido: R$ 10,00 - R$ 16,00',
      'Margem de lucro: 257% - 471%',
      'Destaque hidratação intensa'
    ],
    packagingTips: [
      'Embalagem verde translúcida',
      'Destaque hidratação profunda',
      'Use imagem de folha de aloe vera',
      'Sugira para peles ressecadas'
    ]
  },
  {
    id: 'chocolate',
    slug: 'sabonete-chocolate',
    name: 'Sabonete de Chocolate',
    description: 'Antioxidante e aromático',
    time: '30 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-chocolate.jpg',
    youtubeId: 'YQHsXMglC9A',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de cacau em pó',
      '1 colher de sopa de óleo de cacau',
      '10 gotas de essência de chocolate',
      '5 gotas de corante marrom'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Misture o cacau em pó aos poucos',
      'Adicione o óleo de cacau',
      'Incorpore a essência de chocolate',
      'Ajuste a cor com corante marrom',
      'Despeje nos moldes',
      'Aguarde secar completamente'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,30',
      'Preço sugerido: R$ 8,00 - R$ 14,00',
      'Margem de lucro: 248% - 508%',
      'Apele para o aspecto gourmet'
    ],
    packagingTips: [
      'Embalagem marrom elegante',
      'Destaque propriedades antioxidantes',
      'Use design que lembre chocolate',
      'Posicione como produto gourmet'
    ]
  },
  {
    id: 'maracuja',
    slug: 'sabonete-maracuja',
    name: 'Sabonete de Maracujá',
    description: 'Calmante e relaxante',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-maracuja.jpg',
    youtubeId: 'Bey4XXJAqS8',
    ingredients: [
      '300g de base glicerinada transparente',
      '3 colheres de sopa de polpa de maracujá',
      '1 colher de sopa de óleo de maracujá',
      '10 gotas de essência de maracujá',
      '5 gotas de corante amarelo'
    ],
    instructions: [
      'Prepare a polpa de maracujá coada',
      'Derreta a base glicerinada',
      'Adicione a polpa de maracujá',
      'Incorpore o óleo de maracujá',
      'Adicione essência e corante',
      'Misture delicadamente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,10',
      'Preço sugerido: R$ 10,50 - R$ 16,00',
      'Margem de lucro: 239% - 416%',
      'Destaque propriedades calmantes'
    ],
    packagingTips: [
      'Embalagem amarela relaxante',
      'Destaque efeito calmante',
      'Use sementes de maracujá na decoração',
      'Sugira uso noturno'
    ]
  },
  {
    id: 'cha-verde',
    slug: 'sabonete-cha-verde',
    name: 'Sabonete de Chá Verde',
    description: 'Antioxidante e purificante',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '/images/sabonete-cha-verde.jpg',
    youtubeId: 'L0MK-zUwNJY',
    ingredients: [
      '300g de base glicerinada branca',
      '4 colheres de sopa de chá verde concentrado',
      '1 colher de sopa de folhas de chá verde',
      '10 gotas de essência de chá verde',
      '4 gotas de corante verde'
    ],
    instructions: [
      'Prepare chá verde bem concentrado',
      'Derreta a base glicerinada',
      'Adicione o chá verde frio',
      'Incorpore a essência',
      'Adicione o corante verde',
      'Misture as folhas de chá',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,70',
      'Preço sugerido: R$ 9,50 - R$ 15,00',
      'Margem de lucro: 252% - 455%',
      'Destaque propriedades antioxidantes'
    ],
    packagingTips: [
      'Embalagem verde zen',
      'Destaque tradição oriental',
      'Use folhas de chá na decoração',
      'Posicione como wellness'
    ]
  }
];

export const additionalRecipes: Recipe[] = [
  {
    id: 'acafrao',
    slug: 'sabonete-acafrao',
    name: 'Sabonete de Açafrão',
    description: 'Anti-inflamatório natural com cor dourada',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'ME0a_7_N6Ls',
    ingredients: [
      '300g de base glicerinada branca',
      '1 colher de chá de açafrão em pó',
      '2 colheres de sopa de óleo de coco',
      '8 gotas de essência de baunilha',
      '5 gotas de corante amarelo dourado'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Dissolva o açafrão em um pouco de óleo de coco',
      'Adicione a mistura de açafrão à base',
      'Incorpore a essência de baunilha',
      'Adicione o corante dourado',
      'Misture até obter cor uniforme',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,50',
      'Preço sugerido: R$ 12,00 - R$ 18,00',
      'Margem de lucro: 243% - 414%',
      'Destaque propriedades anti-inflamatórias'
    ],
    packagingTips: [
      'Embalagem dourada premium',
      'Destaque cor natural do açafrão',
      'Use termos como "ayurvédico" e "natural"',
      'Posicione como produto exótico'
    ]
  },
  {
    id: 'alecrim',
    slug: 'sabonete-alecrim',
    name: 'Sabonete de Alecrim',
    description: 'Estimulante e revigorante para o couro cabeludo',
    time: '50 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'hFZFjoX2cGg',
    ingredients: [
      '300g de base glicerinada branca',
      '15 gotas de óleo essencial de alecrim',
      '2 colheres de sopa de alecrim seco',
      '1 colher de sopa de óleo de rícino',
      '4 gotas de corante verde'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o óleo de rícino',
      'Incorpore o óleo essencial de alecrim',
      'Adicione o corante verde',
      'Misture o alecrim seco',
      'Despeje nos moldes',
      'Cure por 48 horas para intensificar o aroma'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,80',
      'Preço sugerido: R$ 13,00 - R$ 20,00',
      'Margem de lucro: 242% - 426%',
      'Foque no benefício para cabelos'
    ],
    packagingTips: [
      'Embalagem verde natural',
      'Destaque uso para cabelos',
      'Adicione ramo de alecrim decorativo',
      'Posicione como produto energizante'
    ]
  },
  {
    id: 'propolis',
    slug: 'sabonete-propolis',
    name: 'Sabonete de Própolis',
    description: 'Antibacteriano natural',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'Ks-_Mh1QhMc',
    ingredients: [
      '300g de base glicerinada branca',
      '2 colheres de sopa de própolis líquido',
      '1 colher de sopa de mel',
      '10 gotas de essência de própolis',
      '4 gotas de corante âmbar'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o própolis líquido',
      'Incorpore o mel',
      'Adicione a essência',
      'Coloque o corante âmbar',
      'Misture bem',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 4,20',
      'Preço sugerido: R$ 15,00 - R$ 22,00',
      'Margem de lucro: 257% - 424%',
      'Destaque propriedades antibacterianas'
    ],
    packagingTips: [
      'Embalagem âmbar premium',
      'Destaque origem natural',
      'Use símbolos de abelhas',
      'Posicione como medicinal'
    ]
  },
  {
    id: 'eucalipto',
    slug: 'sabonete-eucalipto',
    name: 'Sabonete de Eucalipto',
    description: 'Descongestionante e refrescante',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'oyFQVZ2h0V8',
    ingredients: [
      '300g de base glicerinada transparente',
      '15 gotas de óleo essencial de eucalipto',
      '2 colheres de sopa de folhas de eucalipto',
      '1 colher de café de mentol',
      '4 gotas de corante verde'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Adicione o óleo essencial',
      'Incorpore o mentol',
      'Adicione o corante verde',
      'Misture as folhas de eucalipto',
      'Despeje nos moldes',
      'Cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,90',
      'Preço sugerido: R$ 10,00 - R$ 15,00',
      'Margem de lucro: 245% - 417%',
      'Foque no aspecto terapêutico'
    ],
    packagingTips: [
      'Embalagem verde eucalipto',
      'Destaque propriedades descongestionantes',
      'Use folhas de eucalipto na decoração',
      'Sugira para resfriados'
    ]
  },
  {
    id: 'rosa-bulgara',
    slug: 'sabonete-rosa-bulgara',
    name: 'Sabonete de Rosa Búlgara',
    description: 'Luxuoso com pétalas de rosa',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Muito Alta',
    image: '',
    youtubeId: 'zbYf0dd_7wM',
    ingredients: [
      '300g de base glicerinada branca',
      '15 gotas de óleo essencial de rosa búlgara',
      '2 colheres de sopa de pétalas de rosa secas',
      '1 colher de sopa de óleo de rosa mosqueta',
      '5 gotas de corante rosa'
    ],
    instructions: [
      'Derreta a base glicerinada suavemente',
      'Adicione o óleo de rosa mosqueta',
      'Incorpore o óleo essencial de rosa',
      'Adicione o corante rosa',
      'Misture as pétalas delicadamente',
      'Despeje em moldes elegantes',
      'Cure por 48 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 5,50',
      'Preço sugerido: R$ 18,00 - R$ 30,00',
      'Margem de lucro: 227% - 445%',
      'Posicione como produto premium'
    ],
    packagingTips: [
      'Embalagem rosa elegante',
      'Destaque origem búlgara',
      'Use pétalas de rosa na decoração',
      'Posicione como presente romântico'
    ]
  },
  {
    id: 'acai',
    slug: 'sabonete-acai',
    name: 'Sabonete de Açaí',
    description: 'Antioxidante brasileiro',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'QrGrOK8oZG4',
    ingredients: [
      '300g de base glicerinada branca',
      '3 colheres de sopa de polpa de açaí',
      '1 colher de sopa de óleo de açaí',
      '10 gotas de essência de frutas vermelhas',
      '6 gotas de corante roxo'
    ],
    instructions: [
      'Prepare a polpa de açaí',
      'Derreta a base glicerinada',
      'Adicione a polpa de açaí',
      'Incorpore o óleo de açaí',
      'Adicione essência e corante',
      'Misture bem',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,30',
      'Preço sugerido: R$ 11,00 - R$ 17,00',
      'Margem de lucro: 233% - 415%',
      'Destaque superfood brasileiro'
    ],
    packagingTips: [
      'Embalagem roxa vibrante',
      'Destaque antioxidantes naturais',
      'Use símbolos brasileiros',
      'Posicione como produto nacional'
    ]
  },
  {
    id: 'curcuma',
    slug: 'sabonete-curcuma',
    name: 'Sabonete de Cúrcuma',
    description: 'Clareador natural da pele',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'BjQe_3Q_mwI',
    ingredients: [
      '300g de base glicerinada branca',
      '1 colher de sopa de cúrcuma em pó',
      '2 colheres de sopa de óleo de coco',
      '10 gotas de essência de açafrão',
      '5 gotas de corante amarelo'
    ],
    instructions: [
      'Misture a cúrcuma com óleo de coco',
      'Derreta a base glicerinada',
      'Adicione a mistura de cúrcuma',
      'Incorpore a essência',
      'Adicione o corante',
      'Misture uniformemente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,80',
      'Preço sugerido: R$ 10,00 - R$ 16,00',
      'Margem de lucro: 257% - 471%',
      'Destaque propriedades clareadoras'
    ],
    packagingTips: [
      'Embalagem dourada elegante',
      'Destaque ação clareadora',
      'Use termos como "natural" e "ayurvédico"',
      'Sugira uso noturno'
    ]
  },
  {
    id: 'coco-buriti',
    slug: 'sabonete-coco-buriti',
    name: 'Sabonete de Coco e Buriti',
    description: 'Proteção solar natural',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'Sv6dMFF_yts',
    ingredients: [
      '300g de base glicerinada branca',
      '2 colheres de sopa de óleo de buriti',
      '2 colheres de sopa de óleo de coco',
      '1 colher de sopa de coco ralado',
      '10 gotas de essência tropical',
      '4 gotas de corante laranja'
    ],
    instructions: [
      'Derreta a base glicerinada',
      'Misture os óleos de buriti e coco',
      'Adicione à base derretida',
      'Incorpore a essência tropical',
      'Adicione o corante laranja',
      'Misture o coco ralado',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 4,10',
      'Preço sugerido: R$ 14,00 - R$ 22,00',
      'Margem de lucro: 241% - 437%',
      'Destaque proteção solar natural'
    ],
    packagingTips: [
      'Embalagem laranja tropical',
      'Destaque proteção natural',
      'Use símbolos de sol e praia',
      'Sugira uso no verão'
    ]
  },
  {
    id: 'avocado',
    slug: 'sabonete-avocado',
    name: 'Sabonete de Abacate',
    description: 'Ultra hidratante e nutritivo',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'JGwWNGJdvx8',
    ingredients: [
      '300g de base glicerinada branca',
      '4 colheres de sopa de polpa de abacate',
      '2 colheres de sopa de óleo de abacate',
      '10 gotas de essência de frutas',
      '5 gotas de corante verde claro'
    ],
    instructions: [
      'Prepare a polpa de abacate bem lisa',
      'Derreta a base glicerinada',
      'Adicione a polpa de abacate',
      'Incorpore o óleo de abacate',
      'Adicione essência e corante',
      'Misture bem',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,40',
      'Preço sugerido: R$ 12,00 - R$ 18,00',
      'Margem de lucro: 253% - 429%',
      'Destaque hidratação profunda'
    ],
    packagingTips: [
      'Embalagem verde abacate',
      'Destaque nutrição da pele',
      'Use imagem de abacate',
      'Posicione como nutritivo'
    ]
  },
  {
    id: 'banana',
    slug: 'sabonete-banana',
    name: 'Sabonete de Banana',
    description: 'Nutritivo e hidratante',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'L_jWHffIx5E',
    ingredients: [
      '300g de base glicerinada branca',
      '4 colheres de sopa de banana amassada',
      '1 colher de sopa de óleo de banana',
      '10 gotas de essência de banana',
      '4 gotas de corante amarelo'
    ],
    instructions: [
      'Amasse a banana bem madura',
      'Derreta a base glicerinada',
      'Adicione a banana amassada',
      'Incorpore o óleo de banana',
      'Adicione essência e corante',
      'Misture bem',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,20',
      'Preço sugerido: R$ 8,00 - R$ 13,00',
      'Margem de lucro: 264% - 491%',
      'Destaque nutrição da pele'
    ],
    packagingTips: [
      'Embalagem amarela divertida',
      'Destaque vitaminas naturais',
      'Use design tropical',
      'Sugira para toda família'
    ]
  },
  {
    id: 'canela',
    slug: 'sabonete-canela',
    name: 'Sabonete de Canela',
    description: 'Estimulante e aromático',
    time: '40 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'YQHsXMglC9A',
    ingredients: [
      '300g de base glicerinada branca',
      '1 colher de sopa de canela em pó',
      '2 colheres de sopa de óleo de canela',
      '10 gotas de essência de canela',
      '5 gotas de corante marrom'
    ],
    instructions: [
      'Misture a canela com óleo',
      'Derreta a base glicerinada',
      'Adicione a mistura de canela',
      'Incorpore a essência',
      'Adicione o corante marrom',
      'Misture bem',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,90',
      'Preço sugerido: R$ 10,00 - R$ 15,00',
      'Margem de lucro: 245% - 417%',
      'Destaque aroma aconchegante'
    ],
    packagingTips: [
      'Embalagem marrom aconchegante',
      'Destaque aroma estimulante',
      'Use pau de canela na decoração',
      'Sugira uso no inverno'
    ]
  },
  {
    id: 'manga',
    slug: 'sabonete-manga',
    name: 'Sabonete de Manga',
    description: 'Tropical e hidratante',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'H_bGNZn8oWs',
    ingredients: [
      '300g de base glicerinada branca',
      '4 colheres de sopa de polpa de manga',
      '2 colheres de sopa de óleo de manga',
      '10 gotas de essência de manga',
      '5 gotas de corante amarelo'
    ],
    instructions: [
      'Prepare a polpa de manga madura',
      'Derreta a base glicerinada',
      'Adicione a polpa de manga',
      'Incorpore o óleo de manga',
      'Adicione essência e corante',
      'Misture uniformemente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 2,50',
      'Preço sugerido: R$ 8,50 - R$ 14,00',
      'Margem de lucro: 240% - 460%',
      'Destaque frescor tropical'
    ],
    packagingTips: [
      'Embalagem amarela vibrante',
      'Destaque vitaminas da manga',
      'Use design tropical',
      'Sugira uso refrescante'
    ]
  },
  {
    id: 'leite-cabra',
    slug: 'sabonete-leite-cabra',
    name: 'Sabonete de Leite de Cabra',
    description: 'Hidratante premium para pele madura',
    time: '45 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Muito Alta',
    image: '',
    youtubeId: 'kJQP7kiw5Fk',
    ingredients: [
      '300g de base glicerinada branca',
      '4 colheres de sopa de leite de cabra em pó',
      '2 colheres de sopa de óleo de amêndoas',
      '8 gotas de essência de leite',
      '2 gotas de corante branco perolado'
    ],
    instructions: [
      'Dissolva o leite de cabra em pouca água',
      'Derreta a base glicerinada',
      'Adicione a mistura de leite',
      'Incorpore o óleo de amêndoas',
      'Adicione essência e corante',
      'Misture delicadamente',
      'Despeje e cure por 48 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 4,80',
      'Preço sugerido: R$ 16,00 - R$ 28,00',
      'Margem de lucro: 233% - 483%',
      'Posicione como premium anti-idade'
    ],
    packagingTips: [
      'Embalagem branca premium',
      'Destaque leite de cabra',
      'Use design rústico elegante',
      'Sugira para pele madura'
    ]
  },
  {
    id: 'acerola',
    slug: 'sabonete-acerola',
    name: 'Sabonete de Acerola',
    description: 'Rico em vitamina C',
    time: '35 minutos',
    yield: '8-10 sabonetes',
    profitability: 'Alta',
    image: '',
    youtubeId: 'RKmCXdv0QeI',
    ingredients: [
      '300g de base glicerinada transparente',
      '4 colheres de sopa de polpa de acerola',
      '1 colher de sopa de óleo de buriti',
      '10 gotas de essência de acerola',
      '5 gotas de corante vermelho'
    ],
    instructions: [
      'Prepare a polpa de acerola fresca',
      'Derreta a base glicerinada',
      'Adicione a polpa de acerola',
      'Incorpore o óleo de buriti',
      'Adicione essência e corante',
      'Misture uniformemente',
      'Despeje e cure por 24 horas'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 3,00',
      'Preço sugerido: R$ 10,00 - R$ 16,00',
      'Margem de lucro: 233% - 433%',
      'Destaque vitamina C natural'
    ],
    packagingTips: [
      'Embalagem vermelha vibrante',
      'Destaque vitamina C',
      'Use imagem de acerola',
      'Posicione como energizante'
    ]
  },
  {
    id: 'ouro-premium',
    slug: 'sabonete-ouro-premium',
    name: 'Sabonete Premium de Ouro',
    description: 'Luxuoso com mica dourada',
    time: '55 minutos',
    yield: '6-8 sabonetes',
    profitability: 'Muito Alta',
    image: '',
    youtubeId: 'dQw4w9WgXcQ',
    ingredients: [
      '300g de base glicerinada transparente premium',
      '1 colher de chá de mica dourada comestível',
      '2 colheres de sopa de óleo de argan',
      '1 colher de sopa de mel de abelha',
      '8 gotas de essência de champagne',
      '3 gotas de corante dourado'
    ],
    instructions: [
      'Use base glicerinada premium',
      'Derreta em temperatura baixa',
      'Adicione o óleo de argan',
      'Incorpore o mel',
      'Adicione a essência de champagne',
      'Misture a mica dourada por último',
      'Despeje em moldes especiais',
      'Cure por 72 horas para acabamento premium'
    ],
    pricingTips: [
      'Custo por sabonete: R$ 8,50',
      'Preço sugerido: R$ 35,00 - R$ 60,00',
      'Margem de lucro: 312% - 606%',
      'Posicione como produto de luxo'
    ],
    packagingTips: [
      'Caixa dourada premium com fita',
      'Certificado de autenticidade',
      'Destaque ingredientes nobres',
      'Posicione como presente especial'
    ]
  }
];