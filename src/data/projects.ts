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
    id: 'miga',
    name: 'M.I.G.A.',
    tagline: 'Optimiseur d’équipes, calculateur DPS et analyse de builds Genshin Impact basé sur gcsim & KQM',
    description:
      "Application desktop cross-platform (Windows, macOS & Linux) développée en Rust avec Tauri et React. M.I.G.A. importe un compte Genshin Impact au format GOOD/Leyline, pilote des simulations gcsim en local et explique concrètement comment optimiser ses équipes et builds.",
    highlights: [
      'Classement automatique de toutes les équipes jouables et calcul DPS via gcsim',
      'Optimiseur d’artefacts, armes et priorités de progression (db.kqm.gg)',
      'Application native légère propulsée par Rust, Tauri et React (GPL-3.0)',
    ],
    status: 'Application desktop',
    category: 'gaming',
    tags: ['Rust', 'Tauri', 'React', 'gcsim', 'Cross-platform'],
    accent: '#a78bfa',
    liveUrl: 'https://miga-genshin.vercel.app',
    releaseUrl: 'https://github.com/hugodavion/miga/releases',
    monogram: 'MG',
  },
  {
    id: 'stockat',
    name: 'Stockat',
    tagline: 'Logiciel Windows 100 % local de suivi du stock, des achats, des ventes et de la marge',
    description:
      "Application desktop Windows conçue pour piloter l'achat-revente au quotidien : inventaire complet, dépôt-vente, livre des recettes, journal des achats et ventes, calcul automatique de la marge et de la TVA, sauvegardes locales et mises à jour automatiques.",
    highlights: [
      'Suivi du stock, du journal financier, du dépôt-vente et de la marge en temps réel',
      'Fonctionnement 100 % local (IndexedDB + sauvegardes JSON / clé USB)',
      'Installateur Windows dédié, 350+ tests Vitest et mises à jour automatiques (GPL-3.0)',
    ],
    status: 'Application desktop',
    category: 'desktop',
    tags: ['Next.js 16', 'Electron', 'TypeScript', 'Windows', 'Auto-update'],
    accent: '#38bdf8',
    releaseUrl: 'https://github.com/hugodavion/stockat/releases',
    monogram: 'ST',
  },
  {
    id: 'bulle',
    name: 'Bulle',
    tagline: 'Assistant IA embarquable pour sites web (widget JS vanilla + API Next.js & RAG hybride)',
    description:
      "Chatbot IA autonome intégrable en une balise <script> : crawl automatique du sitemap et Schema.org, recherche hybride (embeddings + mots-clés + contexte de page), streaming multi-LLM (Mistral / Ollama) et tableau de bord d'administration.",
    highlights: [
      'Widget JS vanilla < 30 Ko sans dépendance + playground live de configuration',
      'Pipeline RAG hybride, rate-limiting Upstash Redis et webhooks signés HMAC',
      'Couvert par 30 tests unitaires + suite E2E Playwright en CI (AGPL-3.0)',
    ],
    status: 'En production',
    category: 'web',
    tags: ['Next.js 15', 'TypeScript', 'RAG', 'AI SDK', 'Playwright'],
    accent: '#2563eb',
    liveUrl: 'https://bullechatbot.vercel.app',
    releaseUrl: 'https://github.com/hugodavion/bullechatbot',
    monogram: 'BU',
  },
  {
    id: 'mamaison',
    name: 'maMaisonConnectee',
    tagline: 'Console domotique locale Python + relais distant sécurisé pour piloter la maison',
    description:
      "Application locale en Python (FastAPI, SQLite, MQTT, découverte réseau) couplée à un relais web Vercel pour suivre et commander les appareils de la maison depuis son téléphone en toute sécurité.",
    highlights: [
      'Découverte réseau locale, scènes, planification et intégration MQTT',
      'Authentification renforcée : scrypt, TOTP, codes de secours HMAC-SHA256',
      'Exécutable Windows packagé + suite de tests Python & Node en CI (GPL-3.0)',
    ],
    status: 'En production',
    category: 'desktop',
    tags: ['Python', 'FastAPI', 'MQTT', 'Node.js', 'Vercel'],
    accent: '#0ea5e9',
    liveUrl: 'https://mamaisonconnectee.vercel.app',
    releaseUrl: 'https://github.com/hugodavion/maMaison',
    monogram: 'MM',
  },
  {
    id: 'mylittleleague',
    name: 'MyLittleLeague',
    tagline: 'Application de pronostics League of Legends esport entre amis',
    description:
      "Plateforme web et mobile pensée pour faire ses pronostics sur les compétitions League of Legends entre amis : suivi des matchs, classements en temps réel et expérience fluide conçue avec Expo / React Native.",
    highlights: [
      'Pronostics de matchs League of Legends entre amis',
      'Interface cross-platform fluide construite avec Expo & React Native Web',
      'Déployé sur Vercel avec synchronisation automatique des matchs',
    ],
    status: 'En production',
    category: 'gaming',
    tags: ['Expo', 'React Native', 'TypeScript', 'League of Legends', 'Vercel'],
    accent: '#34d399',
    liveUrl: 'https://mylittleleague.vercel.app',
    monogram: 'ML',
  },
  {
    id: 'bulletonsite',
    name: 'BulleTonSite',
    tagline: 'Concept et maquette vitrine d’agence web (projet de démonstration non commercial)',
    description:
      "Maquette one-page de démonstration : carrousel interactif de réalisations avec mini-navigateurs embarqués, thèmes CSS interchangeables et diaporama promo 9:16 — projet vitrine purement conceptuel, sans activité commerciale.",
    highlights: [
      'Maquette vitrine complète avec thèmes CSS et aperçus iframe interactifs',
      'Diaporama promotionnel 9:16 et formulaire en mode démonstration local',
      'Architecture statique légère optimisée (WebP, CSP stricte, Vercel)',
    ],
    status: 'En production',
    category: 'web',
    tags: ['Concept vitrine', 'JavaScript', 'CSS', 'SEO', 'Vercel'],
    accent: '#f59e0b',
    liveUrl: 'https://www.bulletonsite.com',
    thumb: './projects/bulletonsite.jpg',
    monogram: 'BS',
  },
];

export const projectCategoryLabels: Record<'all' | ProjectCategory, string> = {
  all: 'Tous',
  desktop: 'Desktop',
  web: 'Web & Concepts',
  gaming: 'Gaming',
};
