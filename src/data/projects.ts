export type ProjectCategory = 'desktop' | 'web' | 'gaming';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  status: 'En cours · Fonctionnel' | 'En production' | 'Application desktop';
  category: ProjectCategory;
  tags: string[];
  accent: string;
  liveUrl?: string;
  releaseUrl?: string;
  thumb?: string;
  /** Short monogram used when a project does not have a dedicated logo yet. */
  monogram: string;
}

/** Curated showcase projects ordered by priority. */
export const projects: Project[] = [
  {
    id: 'stockat',
    name: 'Stockat',
    tagline: 'Logiciel Windows local de suivi du stock, des achats, des ventes et de la marge',
    description:
      "Application desktop Windows conçue pour piloter l'achat-revente au quotidien : inventaire complet, journal des achats et ventes, calcul automatique de la marge et du chiffre d'affaires, sauvegardes locales et mises à jour automatiques. Encore en finition visuelle (logo en cours), mais déjà très fonctionnel en v1.3.",
    highlights: [
      'Suivi du stock, du journal financier et de la marge en temps réel',
      'Fonctionnement 100 % local avec sauvegardes intégrées',
      'Installateur Windows dédié + mises à jour automatiques via GitHub Releases',
    ],
    status: 'En cours · Fonctionnel',
    category: 'desktop',
    tags: ['Next.js', 'Electron', 'TypeScript', 'Windows', 'Auto-update'],
    accent: '#38bdf8',
    releaseUrl: 'https://github.com/hugodavion/stockat-releases',
    monogram: 'ST',
  },
  {
    id: 'bulletonsite',
    name: 'BulleTonSite',
    tagline: 'Agence de sites vitrines sur mesure pour artisans & PME',
    description:
      "Vitrine commerciale et studio de création web dédié aux artisans, commerçants et professionnels du tourisme : présentation des offres, carrousel interactif de réalisations, mini-navigateurs embarqués et modules JavaScript personnalisés.",
    highlights: [
      'Positionnement clair pour artisans, indépendants et hébergements touristiques',
      'Carrousel de réalisations avec aperçus interactifs',
      'Déploiement rapide, SEO local et architecture modulaire légère',
    ],
    status: 'En production',
    category: 'web',
    tags: ['Agence', 'JavaScript', 'CSS Modules', 'SEO', 'Vercel'],
    accent: '#f59e0b',
    liveUrl: 'https://www.bulletonsite.com',
    thumb: './projects/bulletonsite.jpg',
    monogram: 'BS',
  },
  {
    id: 'miga',
    name: 'M.I.G.A.',
    tagline: 'Connecte un export Genshin Impact GOOD/Leyline à gcsim et explique les résultats',
    description:
      "Application desktop Windows légère développée en Rust avec Tauri. M.I.G.A. importe les données de compte Genshin Impact au format GOOD/Leyline, pilote des simulations gcsim et traduit les résultats bruts en explications claires pour optimiser ses équipes.",
    highlights: [
      'Import direct des exports GOOD / Leyline de Genshin Impact',
      'Pont automatisé vers le moteur de simulation gcsim',
      'Interface desktop native rapide et légère propulsée par Rust & Tauri',
    ],
    status: 'Application desktop',
    category: 'gaming',
    tags: ['Rust', 'Tauri', 'Windows', 'gcsim', 'Outil Gaming'],
    accent: '#a78bfa',
    monogram: 'MG',
  },
  {
    id: 'mylittleleague',
    name: 'MyLittleLeague',
    tagline: 'Application de pronostics League of Legends esport entre amis',
    description:
      "Plateforme web et mobile pensée pour faire ses pronostics sur les compétitions esport de League of Legends entre amis : suivi des matchs, classements en temps réel et expérience fluide conçue avec Expo / React Native.",
    highlights: [
      'Pronostics de matchs esport League of Legends entre amis',
      'Interface cross-platform fluide construite avec Expo & React Native Web',
      'Déployé sur Vercel avec stockage média intégré',
    ],
    status: 'En production',
    category: 'gaming',
    tags: ['Expo', 'React Native', 'TypeScript', 'Esport', 'Vercel'],
    accent: '#34d399',
    liveUrl: 'https://mylittleleague.vercel.app',
    monogram: 'ML',
  },
];

export const projectCategoryLabels: Record<'all' | ProjectCategory, string> = {
  all: 'Tous',
  desktop: 'Desktop',
  web: 'Web & Agence',
  gaming: 'Gaming & Esport',
};
