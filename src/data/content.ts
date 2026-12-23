export const ASSETS = {
  logo: '/assets/aistudio/Logo-NeuroTrilhas-1-1024x252_02885031.png',
  heroMockup: '/assets/aistudio/Mockup-Primeira-Dobra-PNG-1024x1024_9b3d7227.png',
  offerBasic: '/assets/aistudio/Novo-Mockup-Oferta-Basica-1-1024x768_1de498cb.png',
  offerPremium: '/assets/aistudio/Novo-Mockup-Oferta-Premium-1-1024x768_520d4967.png',
  guaranteeBadge: '/assets/aistudio/30-Dias-de-Garantia_3d37a1be.png',
  aboutStat: '/assets/aistudio/Mais-de-31-mil-criancas-819x1024_2df72e9e.png',
  // Fallback for missing attachment Quem-somos-nos-NeuroTrilhas-1-e1785963373988-1024x925.png
  aboutPhotoFallback: '/assets/aistudio/Mockup-Primeira-Dobra-PNG-1024x1024_9b3d7227.png',
} as const;

export const CHECKOUT_URLS = {
  basicDirect: 'https://pay.hotmart.com/S106961112K?checkoutMode=10',
  premiumMain: 'https://pay.hotmart.com/E106972037T?off=zvlmiala&checkoutMode=10',
  popupPremium: 'https://pay.hotmart.com/E106972037T?checkoutMode=10&sck=BioInsta',
  popupBasic: 'https://pay.hotmart.com/S106961112K?checkoutMode=10&sck=BioInsta',
} as const;

export const CAROUSEL_IMAGES: readonly string[] = [
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-01_4ef16088.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-02_c1818f8c.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-03_74173be8.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-04_110de092.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-05_26fbe6be.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-06_942e8218.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-07_2b42c122.jpg',
  '/assets/aistudio/Por-que-escolher-o-NeuroTrilhas_-08_b414ad13.jpg',
];

export interface FundamentalItem {
  number: number;
  title: string;
  description: string;
}

export const FUNDAMENTAL_ITEMS: readonly FundamentalItem[] = [
  {
    number: 1,
    title: 'Novos caminhos de aprendizagem',
    description:
      'Durante a infância, o cérebro está em constante desenvolvimento. Atividades variadas e progressivas ajudam a fortalecer habilidades como atenção, memória, raciocínio e coordenação.',
  },
  {
    number: 2,
    title: 'Engajamento por meio da brincadeira',
    description:
      'Quando a criança se diverte, tende a participar por mais tempo e com menos resistência. Por isso, o NeuroTrilhas transforma o estímulo cognitivo em uma experiência leve, prazerosa e envolvente.',
  },
  {
    number: 3,
    title: 'Mais organização e previsibilidade',
    description:
      'Uma rotina curta de atividades ajuda a criança a compreender o que precisa fazer, seguir etapas e concluir pequenos desafios, desenvolvendo autonomia, segurança e organização mental.',
  },
  {
    number: 4,
    title: 'Autorregulação emocional',
    description:
      'Ao lidar com regras, tentativas, erros e conquistas, a criança exercita paciência, controle da impulsividade e tolerância à frustração de forma prática.',
  },
  {
    number: 5,
    title: 'Foco construído passo a passo',
    description:
      'Os desafios começam de maneira acessível e podem avançar gradualmente, ajudando a criança a permanecer concentrada por mais tempo, sem pressão e respeitando o próprio ritmo.',
  },
];

export interface BonusItem {
  badge: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  oldPrice: string;
  exclusive?: boolean;
}

export const BONUS_ITEMS: readonly BonusItem[] = [
  {
    badge: 'BÔNUS 01',
    image: '/assets/aistudio/Bonus-01-NeuroTrilhas-1024x1024_0f187199.png',
    alt: 'Bônus 1',
    title: 'Desafio Foco em 7 Dias',
    description:
      'Uma sequência prática de atividades curtas para ajudar a criança a desenvolver mais atenção, constância e confiança ao concluir tarefas.',
    oldPrice: 'R$27,00',
  },
  {
    badge: 'BÔNUS 02',
    image: '/assets/aistudio/Bonus-02-NeuroTrilhas-1024x1024_df3d3b2b.png',
    alt: 'Bônus 2',
    title: 'Quadro Visual da NeuroRotina',
    description:
      'Um quadro simples e colorido para organizar estudos, brincadeiras, descanso e pequenas responsabilidades, trazendo mais previsibilidade para o dia da criança.',
    oldPrice: 'R$27,00',
  },
  {
    badge: 'BÔNUS 03',
    image: '/assets/aistudio/Bonus-03-NeuroTrilhas-1024x1024_fd239227.png',
    alt: 'Bônus 3',
    title: 'Cartas das Emoções em Jogo',
    description:
      'Cartinhas lúdicas para ajudar a criança a reconhecer, nomear e expressar sentimentos, além de trabalhar paciência, frustração e autorregulação.',
    oldPrice: 'R$37,00',
  },
  {
    badge: 'BÔNUS 04',
    image: '/assets/aistudio/Bonus-04-NeuroTrilhas-1024x1024_26f7a273.png',
    alt: 'Bônus 4',
    title: 'Cartões de Pausa e Autorregulação',
    description:
      'Um conjunto de cartões visuais com respirações, pausas rápidas e comandos simples para ajudar a criança a se acalmar e retomar a atividade com mais tranquilidade.',
    oldPrice: 'R$29,00',
  },
  {
    badge: 'BÔNUS 05',
    image: '/assets/aistudio/Bonus-05-NeuroTrilhas-1024x1024_3a345664.png',
    alt: 'Bônus 5',
    title: 'Guia Para Pais e Professores',
    description:
      'Orientações práticas para aplicar as atividades, adaptar os desafios por idade, evitar frustrações e acompanhar a evolução da criança de forma leve.',
    oldPrice: 'R$47,00',
  },
  {
    badge: 'BÔNUS EXCLUSIVO',
    image: '/assets/aistudio/BONUS-EXCLUSIVO-_-COMUNIDADE-NEUROTRILHAS-1024x1005_8103c929.png',
    alt: 'Bônus exclusivo',
    title: 'Comunidade NeuroTrilhas',
    description:
      'Você terá acesso à Comunidade NeuroTrilhas, um grupo exclusivo no WhatsApp para quem decidiu sair da intenção e começar a aplicar.',
    oldPrice: 'R$47,00',
    exclusive: true,
  },
];

export interface TestimonialItem {
  name: string;
  meta: string;
  quote: string;
  likes: number;
  avatar?: string;
  initials?: string;
}

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    name: 'Mariana Mattos',
    meta: 'Mãe do Lucas, 7 anos · há 2 sem.',
    quote:
      '"O NeuroTrilhas chamou a atenção dele de verdade. As atividades são bonitas, variadas e fáceis de entender. Agora ele mesmo pede para escolher o próximo desafio."',
    likes: 142,
    avatar: '/assets/aistudio/Mulher-01_7948a891.png',
  },
  {
    name: 'Renata Reis',
    meta: 'Mãe da Sofia, 5 anos · há 5 dias',
    quote:
      '"Não sou professora nem terapeuta, mas o material é simples, organizado e intuitivo. Em poucos minutos já consigo aplicar, sem pressão e sem complicação."',
    likes: 97,
    avatar: '/assets/aistudio/Mulher-02_c2aef727.png',
  },
  {
    name: 'Camilla de Almeida',
    meta: 'Mãe do Pedro, 9 anos · há 1 sem.',
    quote:
      '"O NeuroTrilhas me surpreendeu pela variedade. Trabalha memória, atenção, coordenação e raciocínio de forma leve. Foi um dos materiais mais completos que já comprei."',
    likes: 201,
    avatar: '/assets/aistudio/Mulher-03-1_dc96bba0.png',
  },
  {
    name: 'Cassandra Silva',
    meta: 'Mãe do Deiverson, 6 anos · há 3 sem.',
    quote:
      '"Eu já tinha tentado de tudo pra fazer o Deiverson sentar e prestar atenção em alguma coisa por mais de 5 minutos. Com o NeuroTrilhas foi diferente: na primeira semana ele já estava pedindo pra fazer \'mais uma missão\' antes de dormir. Não é só concentração que melhorou, é o brilho no olho dele."',
    likes: 342,
    initials: 'CS',
  },
];

export const SOCIAL_PROOF_PRINTS: readonly string[] = [
  '/assets/aistudio/DP-01-NeuroTrilhas-1024x367_615fb566.png',
  '/assets/aistudio/DP-02-NeuroTrilhas-1024x768_03baa121.png',
  '/assets/aistudio/DP-03-NeuroTrilhas-768x1024_a24a0aa5.png',
  '/assets/aistudio/DP-04-NeuroTrilhas-768x1024_8406dfb3.png',
  '/assets/aistudio/Dp-atualizado-1-576x1024_ed653952.png',
];

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Para qual idade o NeuroTrilhas é indicado?',
    answer:
      'Para crianças de 3 a 14 anos, com atividades que podem ser adaptadas ao ritmo e ao nível de cada uma.',
    defaultOpen: true,
  },
  {
    question: 'Preciso ser professora ou terapeuta para aplicar?',
    answer:
      'Não. O material é simples, visual e fácil de usar, mesmo para quem nunca aplicou atividades pedagógicas.',
  },
  {
    question: 'Quanto tempo a criança precisa fazer por dia?',
    answer:
      'Poucos minutos já são suficientes. O ideal é começar com 10 a 15 minutos, sem pressão e respeitando o interesse da criança.',
  },
  {
    question: 'Como receberei o material?',
    answer:
      'O acesso é digital e imediato após a confirmação do pagamento. Você poderá baixar, imprimir e utilizar quantas vezes precisar.',
  },
  {
    question: 'E se o NeuroTrilhas não funcionar para minha família?',
    answer:
      'Você tem 30 dias de garantia. Caso não fique satisfeita, poderá solicitar o reembolso integral, sem burocracia.',
  },
];

export interface RecentPurchase {
  nome: string;
  cidade: string;
  produto: string;
  tempo: string;
}

export const RECENT_PURCHASES: readonly RecentPurchase[] = [
  { nome: 'Mariana S.', cidade: 'São Paulo - SP', produto: 'NeuroTrilhas', tempo: 'há 3 minutos' },
  { nome: 'Renata F.', cidade: 'Curitiba - PR', produto: 'NeuroTrilhas', tempo: 'há 7 minutos' },
  { nome: 'Juliana P.', cidade: 'Salvador - BA', produto: 'NeuroTrilhas', tempo: 'há 12 minutos' },
];
