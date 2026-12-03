export interface Rect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface InteractiveZone {
  id: 'pc' | 'tv' | 'bookshelf' | 'bed' | 'stairs' | 'chest';
  label: string;
  prompt: string;
  x: number;
  y: number;
  radius: number;
  /** Dialogue lines shown when interacting with non-PC furniture. */
  dialogue?: string[];
}

/** Native pixel dimensions of nb2-bedroom.png. */
export const ROOM_WIDTH = 329;
export const ROOM_HEIGHT = 343;

/** Walkable interior perimeter inset from the sprite's outer walls. */
export const ROOM_BOUNDS = {
  left: 20,
  right: 309,
  top: 56,
  bottom: 328,
} as const;

/** Spawn point near the center of the bedroom rug. */
export const PLAYER_SPAWN = {
  x: 164,
  y: 215,
} as const;

export const PLAYER_SPEED = 112;

/**
 * Axis-aligned bounding boxes for solid furniture in nb2-bedroom.png.
 * Replaces the brittle v1 PNG collision mask with deterministic geometry.
 */
export const FURNITURE_COLLIDERS: Rect[] = [
  // Left bookshelf
  { id: 'bookshelf', x: 18, y: 54, w: 32, h: 64 },
  // Top-center TV console & rug-side shelf
  { id: 'tv', x: 58, y: 48, w: 144, h: 92 },
  // Upper-right chest / dresser
  { id: 'chest', x: 204, y: 52, w: 68, h: 54 },
  // Bottom-center bench / table
  { id: 'bench', x: 116, y: 300, w: 78, h: 30 },
  // Right potted plant
  { id: 'plant', x: 274, y: 160, w: 32, h: 46 },
  // Lower-right bed
  { id: 'bed', x: 266, y: 220, w: 46, h: 96 },
  // Lower-left PC desk
  { id: 'pc-desk', x: 18, y: 258, w: 32, h: 36 },
];

/** Interactive hotspots around the room. */
export const INTERACTIVE_ZONES: InteractiveZone[] = [
  {
    id: 'pc',
    label: 'PC de Hugo',
    prompt: 'E · Allumer le PC',
    x: 42,
    y: 280,
    radius: 34,
  },
  {
    id: 'tv',
    label: 'Téléviseur',
    prompt: 'E · Regarder la TV',
    x: 130,
    y: 146,
    radius: 30,
    dialogue: [
      'Un match de League of Legends passe en direct à la télé !',
      '« Ça donne envie de lancer un pronostic sur MyLittleLeague… »',
    ],
  },
  {
    id: 'bookshelf',
    label: 'Bibliothèque',
    prompt: 'E · Examiner',
    x: 42,
    y: 124,
    radius: 26,
    dialogue: [
      'Des livres sur TypeScript, Rust, Java Spring et l’architecture réseau.',
      'Une note dépasse : « Pense à allumer le PC en bas à gauche pour voir le portfolio ! »',
    ],
  },
  {
    id: 'bed',
    label: 'Lit',
    prompt: 'E · Se reposer',
    x: 262,
    y: 256,
    radius: 28,
    dialogue: [
      'Pas le temps de dormir, il y a encore des features à shipper sur Stockat !',
    ],
  },
  {
    id: 'stairs',
    label: 'Escaliers',
    prompt: 'E · Escaliers',
    x: 292,
    y: 86,
    radius: 32,
    dialogue: [
      'Bienvenue dans la chambre de Hugo Davion (v2).',
      'Approche-toi du PC en bas à gauche — ou clique sur « Ouvrir le PC » en haut à droite !',
    ],
  },
];

/** Pure helper used by both Phaser and unit tests to find the closest active hotspot. */
export function findNearestZone(x: number, y: number): InteractiveZone | null {
  let closest: InteractiveZone | null = null;
  let bestDist = Infinity;

  for (const zone of INTERACTIVE_ZONES) {
    const dist = Math.hypot(x - zone.x, y - zone.y);
    if (dist <= zone.radius && dist < bestDist) {
      bestDist = dist;
      closest = zone;
    }
  }

  return closest;
}
