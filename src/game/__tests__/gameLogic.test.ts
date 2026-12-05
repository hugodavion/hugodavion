import { describe, expect, it } from 'vitest';
import { projects } from '../../data/projects';
import { findNearestZone } from '../../data/roomConfig';
import {
  BOARD_SIZE,
  createInitialBoard,
  findMatches,
  resolveCascades,
  swapCells,
  type Board,
} from '../shufflemonLogic';

describe('roomConfig.findNearestZone', () => {
  it('detects the PC hotspot when standing near the desk', () => {
    const zone = findNearestZone(44, 282);
    expect(zone?.id).toBe('pc');
  });

  it('returns null in the middle of the bedroom rug', () => {
    expect(findNearestZone(164, 215)).toBeNull();
  });
});

describe('projects ordering', () => {
  it('lists M.I.G.A. first, followed by Stockat, Bulle, maMaison, MyLittleLeague, and BulleTonSite', () => {
    expect(projects.map((p) => p.id)).toEqual([
      'miga',
      'stockat',
      'bulle',
      'mamaison',
      'mylittleleague',
      'bulletonsite',
    ]);
  });
});

describe('shufflemonLogic', () => {
  it('generates a 6x6 board with no pre-existing matches', () => {
    const board = createInitialBoard();
    expect(board).toHaveLength(BOARD_SIZE);
    for (const row of board) {
      expect(row).toHaveLength(BOARD_SIZE);
    }
    expect(findMatches(board)).toHaveLength(0);
  });

  it('detects horizontal and vertical matches of 3+ and resolves cascades', () => {
    const board: Board = [
      ['pikachu', 'pikachu', 'pikachu', 'eevee', 'gengar', 'squirtle'],
      ['bulbasaur', 'charmander', 'squirtle', 'eevee', 'pikachu', 'gengar'],
      ['charmander', 'bulbasaur', 'gengar', 'eevee', 'charmander', 'bulbasaur'],
      ['squirtle', 'gengar', 'charmander', 'pikachu', 'squirtle', 'eevee'],
      ['eevee', 'squirtle', 'bulbasaur', 'gengar', 'bulbasaur', 'charmander'],
      ['gengar', 'eevee', 'pikachu', 'charmander', 'gengar', 'pikachu'],
    ];

    const matches = findMatches(board);
    expect(matches.length).toBeGreaterThanOrEqual(6);

    const resolved = resolveCascades(board);
    expect(resolved.points).toBeGreaterThan(0);
    expect(resolved.combos).toBeGreaterThanOrEqual(1);
    expect(findMatches(resolved.board)).toHaveLength(0);
  });

  it('swaps any two tiles immutably', () => {
    const board = createInitialBoard();
    const a = board[0][0];
    const b = board[5][5];
    const swapped = swapCells(board, { row: 0, col: 0 }, { row: 5, col: 5 });
    expect(swapped[0][0]).toBe(b);
    expect(swapped[5][5]).toBe(a);
    expect(board[0][0]).toBe(a);
  });
});
