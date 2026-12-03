export interface Skill {
  name: string;
  category: 'fullstack' | 'frontend' | 'backend' | 'languages' | 'game' | 'network' | 'tools';
}

export interface Experience {
  company: string;
  period: string;
  role: string;
  highlights: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  highlights: string[];
}

export interface Language {
  name: string;
  level: string;
}

/** Core profile metadata displayed across the PC interface and terminal. */
export const profile = {
  name: 'Hugo Davion',
  handle: 'hugodavion',
  initials: 'HD',
  title: 'Développeur full stack · Alternance CGI',
  tagline: 'Applications web, logiciels desktop, réseaux et expériences interactives.',
  location: 'France',
  age: 22,
  bio: [
    'Développeur full stack, web et technicien réseaux. En alternance chez CGI (TypeScript, Java Spring, PostgreSQL) et en cycle ingénieur RIOC à UniLaSalle Amiens.',
    'En parallèle, je conçois des logiciels métier desktop, des sites vitrines pour artisans/PME et des projets interactifs ou esport.',
    'Rigoureux, autonome et à l’aise autant en équipe qu’en environnement technique varié.',
  ],
  links: {
    email: 'davionhugo@gmail.com',
    phone: '00 00 00 00 00',
    github: 'https://github.com/hugodavion',
    linkedin: 'https://www.linkedin.com/in/hugodavion',
  },
  services: [
    {
      title: 'Sites vitrines',
      desc: 'Landing pages sur mesure, SEO local, performance et mise en ligne rapide.',
    },
    {
      title: 'Apps & logiciels métier',
      desc: 'Applications web, Electron / Tauri desktop, APIs REST et outils internes.',
    },
    {
      title: 'Expériences interactives',
      desc: 'Portfolios gamifiés, jeux 2D navigateur, outils communautaires et esport.',
    },
  ],
};

export const experiences: Experience[] = [
  {
    company: 'CGI',
    period: '2025 – 2026',
    role: 'Alternance · Développeur full stack',
    highlights: [
      'Front-end TypeScript : interfaces, composants réutilisables et intégration API',
      'Back-end Java Spring : services métier, endpoints REST et qualité logicielle',
      'PostgreSQL : modélisation relationnelle, requêtes et évolutions de schéma',
    ],
  },
  {
    company: 'Airbus Atlantic · Méaulte',
    period: '2024 – 2025',
    role: 'Alternance · Support N2 & Automatisation',
    highlights: [
      'Scripts internes pour automatiser les tâches récurrentes et réduire les délais',
      'Support technique N2 sur un parc de 250+ postes et gestion de workflow',
      'Collaboration quotidienne en anglais avec des équipes basées en Inde',
    ],
  },
  {
    company: 'Numih · Amiens',
    period: '2023 – 2024',
    role: 'Stages · SQL & Systèmes',
    highlights: [
      'Requêtes SQL, automatisation de processus internes et documentation technique',
      'Support utilisateur, maintenance de 150+ machines et Active Directory',
    ],
  },
];

export const education: Education[] = [
  {
    school: 'UniLaSalle Amiens',
    degree: 'Cycle ingénieur RIOC (Réseaux, Informatique et Objets Connectés)',
    period: '2025 – 2026',
    highlights: [
      'Architecture logicielle, réseaux et systèmes, full stack, cybersécurité, IoT',
    ],
  },
  {
    school: "IUT d'Amiens",
    degree: 'Licence pro Réseaux et Génie Informatique',
    period: '2024 – 2025',
    highlights: [
      'Administration réseaux (TCP/IP, VLAN), Windows Server, scripting, C#, React',
    ],
  },
  {
    school: 'Lycée Saint-Rémi',
    degree: 'BTS SIO option SLAM',
    period: '2022 – 2024',
    highlights: [
      'POO (C#, Java), développement web, SQL/MySQL, UML, Linux/Windows, Cisco',
    ],
  },
];

export const languages: Language[] = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'C1 professionnel' },
];

export const skills: Skill[] = [
  { name: 'Full Stack', category: 'fullstack' },
  { name: 'Architecture web', category: 'fullstack' },
  { name: 'APIs REST', category: 'fullstack' },
  { name: 'Electron / Tauri', category: 'fullstack' },

  { name: 'React / Next.js', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Expo / React Native', category: 'frontend' },
  { name: 'Vite & Motion', category: 'frontend' },

  { name: 'Java / Spring', category: 'backend' },
  { name: 'Node.js / Express', category: 'backend' },
  { name: 'PostgreSQL', category: 'backend' },
  { name: 'Supabase / SQL', category: 'backend' },

  { name: 'TypeScript / JS', category: 'languages' },
  { name: 'Java', category: 'languages' },
  { name: 'Rust', category: 'languages' },
  { name: 'C# / .NET', category: 'languages' },
  { name: 'Python', category: 'languages' },

  { name: 'Phaser 3', category: 'game' },
  { name: 'Babylon.js / WebGL', category: 'game' },
  { name: 'Godot 4', category: 'game' },
  { name: 'Unreal Engine 5', category: 'game' },

  { name: 'TCP/IP & VLAN', category: 'network' },
  { name: 'Linux', category: 'network' },
  { name: 'Windows Server', category: 'network' },
  { name: 'Active Directory', category: 'network' },

  { name: 'Git / GitHub', category: 'tools' },
  { name: 'Vercel', category: 'tools' },
  { name: 'Docker', category: 'tools' },
  { name: 'Playwright / Vitest', category: 'tools' },
  { name: 'Figma', category: 'tools' },
];

export const skillCategoryLabels: Record<Skill['category'], string> = {
  fullstack: 'Full Stack & Desktop',
  frontend: 'Frontend & Mobile',
  backend: 'Backend & Données',
  languages: 'Langages',
  game: 'Jeux & 3D',
  network: 'Réseaux & Systèmes',
  tools: 'Outils & DevOps',
};
