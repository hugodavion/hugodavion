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
  left: 10,
  right: 325,
  top: 108,
  bottom: 334,
} as const;

/** Spawn point near the center of the bedroom rug. */
export const PLAYER_SPAWN = {
  x: 164,
  y: 215,
} as const;

export const PLAYER_SPEED = 112;

/**
 * Axis-aligned bounding boxes for solid furniture in nb2-bedroom.png (329x343).
 * Calibrated directly against the sprite pixel boundaries.
 */
export const FURNITURE_COLLIDERS: Rect[] = [
  // Top-left bookshelf / wardrobe
  { id: 'bookshelf', x: 10, y: 76, w: 32, h: 66 },
  // Top-left/center TV & console
  { id: 'tv', x: 46, y: 94, w: 88, h: 52 },
  // Top-center brown dresser
  { id: 'chest', x: 136, y: 108, w: 68, h: 34 },
  // Right potted plant
  { id: 'plant', x: 294, y: 136, w: 34, h: 50 },
  // Left red trash bin above the PC desk
  { id: 'trash', x: 10, y: 202, w: 28, h: 34 },
  // Full-height white PC desk along the lower-left wall
  { id: 'pc-desk', x: 10, y: 236, w: 30, h: 99 },
  // Bottom-center wooden bench
  { id: 'bench', x: 108, y: 301, w: 90, h: 35 },
  // Lower-right purple bed
  { id: 'bed', x: 259, y: 272, w: 70, h: 64 },
];

/** Interactive hotspots around the room. */
export const INTERACTIVE_ZONES: InteractiveZone[] = [
  {
    id: 'pc',
    label: 'PC de Hugo',
    prompt: 'E · Allumer le PC',
    x: 46,
    y: 276,
    radius: 36,
  },
  {
    id: 'tv',
    label: 'Téléviseur',
    prompt: 'E · Regarder la TV',
    x: 90,
    y: 148,
    radius: 32,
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
    y: 144,
    radius: 28,
    dialogue: [
      'Des livres sur TypeScript, Rust, Java Spring et l’architecture réseau.',
      'Une note dépasse : « Pense à allumer le PC en bas à gauche pour voir le portfolio ! »',
    ],
  },
  {
    id: 'bed',
    label: 'Lit',
    prompt: 'E · Se reposer',
    x: 256,
    y: 296,
    radius: 30,
    dialogue: [
      'Pas le temps de dormir, il y a encore des features à shipper sur Stockat !',
    ],
  },
  {
    id: 'stairs',
    label: 'Escaliers',
    prompt: 'E · Escaliers',
    x: 286,
    y: 136,
    radius: 36,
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
