export interface Course {
  id: number;
  title: string;
  description: string;
  image: string;
  price: string;
  link: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: 'Velas Artesanais Profissionais',
    description: 'Aprenda a criar velas artesanais incríveis e lucrativas. Técnicas avançadas de modelagem, aromatização e decoração.',
    image: '/images/Gemini_Generated_Image_1lrl1g1lrl1g1lrl.png',
    price: 'R$ 197,00',
    link: '#',
  },
  {
    id: 2,
    title: 'Cosméticos Naturais do Zero',
    description: 'Produza seus próprios cosméticos naturais. Cremes, loções, shampoos e muito mais com ingredientes naturais.',
    image: '/images/Gemini_Generated_Image_lfnlyslfnlyslfnl.png',
    price: 'R$ 247,00',
    link: '#',
  },
  {
    id: 3,
    title: 'Aromaterapia Profissional',
    description: 'Domine a arte da aromaterapia. Aprenda sobre óleos essenciais, suas propriedades e como criar blends terapêuticos.',
    image: '/images/Gemini_Generated_Image_3w5wfp3w5wfp3w5w.png',
    price: 'R$ 197,00',
    link: '#',
  },
];
