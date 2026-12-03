export interface PokemonTileType {
  id: string;
  name: string;
  sprite: string;
  accent: string;
}

export const SHUFFLEMON_SPECIES: PokemonTileType[] = [
  { id: 'pikachu', name: 'Pikachu', sprite: './sprites/pokemon/pikachu.png', accent: '#facc15' },
  { id: 'bulbasaur', name: 'Bulbizarre', sprite: './sprites/pokemon/bulbasaur.png', accent: '#4ade80' },
  { id: 'charmander', name: 'Salamèche', sprite: './sprites/pokemon/charmander.png', accent: '#fb923c' },
  { id: 'squirtle', name: 'Carapuce', sprite: './sprites/pokemon/squirtle.png', accent: '#38bdf8' },
  { id: 'gengar', name: 'Ectoplasma', sprite: './sprites/pokemon/gengar.png', accent: '#a78bfa' },
  { id: 'eevee', name: 'Évoli', sprite: './sprites/pokemon/eevee.png', accent: '#d97706' },
];

export const BOARD_SIZE = 6;
export const MAX_MOVES = 15;

export interface CellCoord {
  row: number;
  col: number;
}

export type Board = (string | null)[][];

function randomSpeciesId(exclude: Set<string> = new Set()): string {
  const pool = SHUFFLEMON_SPECIES.filter((s) => !exclude.has(s.id));
  const pick = pool[Math.floor(Math.random() * pool.length)] ?? SHUFFLEMON_SPECIES[0];
  return pick.id;
}

/** Creates a 6x6 board with zero initial matches. */
export function createInitialBoard(): Board {
  const board: Board = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null),
  );

  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const forbidden = new Set<string>();
      if (c >= 2 && board[r][c - 1] === board[r][c - 2] && board[r][c - 1]) {
        forbidden.add(board[r][c - 1]!);
      }
      if (r >= 2 && board[r - 1][c] === board[r - 2][c] && board[r - 1][c]) {
        forbidden.add(board[r - 1][c]!);
      }
      board[r][c] = randomSpeciesId(forbidden);
    }
  }

  return board;
}

/** Finds all coordinates belonging to any horizontal or vertical run of 3+ identical Pokémon. */
export function findMatches(board: Board): CellCoord[] {
  const matched = new Set<string>();

  // Horizontal runs
  for (let r = 0; r < BOARD_SIZE; r++) {
    let runStart = 0;
    for (let c = 1; c <= BOARD_SIZE; c++) {
      const prev = board[r][c - 1];
      const curr = c < BOARD_SIZE ? board[r][c] : null;
      if (curr && curr === prev) continue;
      const runLen = c - runStart;
      if (prev && runLen >= 3) {
        for (let k = runStart; k < c; k++) matched.add(`${r},${k}`);
      }
      runStart = c;
    }
  }

  // Vertical runs
  for (let c = 0; c < BOARD_SIZE; c++) {
    let runStart = 0;
    for (let r = 1; r <= BOARD_SIZE; r++) {
      const prev = board[r - 1][c];
      const curr = r < BOARD_SIZE ? board[r][c] : null;
      if (curr && curr === prev) continue;
      const runLen = r - runStart;
      if (prev && runLen >= 3) {
        for (let k = runStart; k < r; k++) matched.add(`${k},${c}`);
      }
      runStart = r;
    }
  }

  return [...matched].map((key) => {
    const [row, col] = key.split(',').map(Number);
    return { row, col };
  });
}

/** Returns a cloned board with two tiles swapped. */
export function swapCells(board: Board, a: CellCoord, b: CellCoord): Board {
  const next = board.map((row) => [...row]);
  const tmp = next[a.row][a.col];
  next[a.row][a.col] = next[b.row][b.col];
  next[b.row][b.col] = tmp;
  return next;
}

/** Clears matched cells, drops remaining tiles down, and refills empty slots from the top. */
export function collapseAndRefill(board: Board, matches: CellCoord[]): Board {
  const next = board.map((row) => [...row]);
  for (const { row, col } of matches) {
    next[row][col] = null;
  }

  for (let c = 0; c < BOARD_SIZE; c++) {
    const columnValues: string[] = [];
    for (let r = BOARD_SIZE - 1; r >= 0; r--) {
      if (next[r][c]) columnValues.push(next[r][c]!);
    }
    for (let r = BOARD_SIZE - 1; r >= 0; r--) {
      const idx = BOARD_SIZE - 1 - r;
      next[r][c] = columnValues[idx] ?? randomSpeciesId();
    }
  }

  return next;
}

/** Resolves all cascading matches after a valid swap and returns the final board + total points + combos. */
export function resolveCascades(board: Board): {
  board: Board;
  points: number;
  combos: number;
} {
  let current = board;
  let points = 0;
  let combos = 0;

  while (true) {
    const matches = findMatches(current);
    if (matches.length === 0) break;
    combos += 1;
    points += matches.length * 30 * combos;
    current = collapseAndRefill(current, matches);
  }

  return { board: current, points, combos };
}
