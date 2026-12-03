import { useState } from 'react';
import { RotateCcw, Sparkles, Trophy } from 'lucide-react';
import {
  MAX_MOVES,
  SHUFFLEMON_SPECIES,
  createInitialBoard,
  findMatches,
  resolveCascades,
  swapCells,
  type Board,
  type CellCoord,
} from '../../../game/shufflemonLogic';
import { playDialogueSfx, playMatchSfx } from '../../../game/audio/retroSfx';
import { useAppStore } from '../../../store/useAppStore';

const SPECIES_BY_ID = Object.fromEntries(SHUFFLEMON_SPECIES.map((s) => [s.id, s]));

/**
 * Shufflemon Easter Egg: Pokémon Shuffle-inspired match-3 puzzle.
 * Swap any two Pokémon on the 6x6 board to align 3+ identical sprites within 15 moves.
 */
export function ShufflemonTab() {
  const [board, setBoard] = useState<Board>(() => createInitialBoard());
  const [selected, setSelected] = useState<CellCoord | null>(null);
  const [movesLeft, setMovesLeft] = useState(MAX_MOVES);
  const [score, setScore] = useState(0);
  const [statusMsg, setStatusMsg] = useState('Échange 2 Pokémon n’importe où sur la grille pour en aligner 3+ !');
  const [invalidPair, setInvalidPair] = useState<string | null>(null);

  const bestScore = useAppStore((s) => s.shufflemonBestScore);
  const recordBestScore = useAppStore((s) => s.recordShufflemonScore);

  const isGameOver = movesLeft <= 0;

  const resetGame = () => {
    setBoard(createInitialBoard());
    setSelected(null);
    setMovesLeft(MAX_MOVES);
    setScore(0);
    setStatusMsg('Nouvelle partie ! Fais le meilleur score en 15 coups.');
  };

  const handleCellClick = (row: number, col: number) => {
    if (isGameOver) return;

    if (!selected) {
      setSelected({ row, col });
      return;
    }

    if (selected.row === row && selected.col === col) {
      setSelected(null);
      return;
    }

    const swapped = swapCells(board, selected, { row, col });
    const initialMatches = findMatches(swapped);

    if (initialMatches.length === 0) {
      // Invalid move: flash feedback without consuming a move.
      playDialogueSfx();
      setInvalidPair(`${row},${col}`);
      setStatusMsg('Aucun alignement de 3 ! Essaie un autre échange.');
      setSelected(null);
      window.setTimeout(() => setInvalidPair(null), 260);
      return;
    }

    const result = resolveCascades(swapped);
    const nextScore = score + result.points;
    const nextMoves = movesLeft - 1;

    playMatchSfx(result.combos);
    setBoard(result.board);
    setScore(nextScore);
    setMovesLeft(nextMoves);
    setSelected(null);

    if (nextScore > bestScore) {
      recordBestScore(nextScore);
    }

    if (nextMoves === 0) {
      setStatusMsg(`Partie terminée ! Score final : ${nextScore} pts.`);
    } else if (result.combos > 1) {
      setStatusMsg(`Combo ×${result.combos} ! +${result.points} pts`);
    } else {
      setStatusMsg(`Bien joué ! +${result.points} pts`);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Shufflemon</h2>
            <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-300">
              Easter Egg
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            Règle Pokémon Shuffle : clique 2 têtes (même éloignées) pour créer un alignement de 3+.
          </p>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Rejouer
        </button>
      </div>

      {/* Score & Moves HUD */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3 text-center">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Score</p>
          <p className="mt-0.5 font-mono text-lg font-bold text-white">{score}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3 text-center">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">Coups</p>
          <p
            className={`mt-0.5 font-mono text-lg font-bold ${
              movesLeft <= 3 ? 'text-rose-400' : 'text-sky-300'
            }`}
          >
            {movesLeft}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-3 text-center">
          <p className="flex items-center justify-center gap-1 text-[11px] uppercase tracking-wider text-amber-300">
            <Trophy className="h-3 w-3" /> Record
          </p>
          <p className="mt-0.5 font-mono text-lg font-bold text-amber-200">{bestScore}</p>
        </div>
      </div>

      {/* 6x6 Pokémon Grid */}
      <div className="relative mx-auto grid aspect-square max-w-[380px] grid-cols-6 gap-1.5 rounded-2xl border border-white/10 bg-slate-950/90 p-2.5 shadow-inner">
        {board.map((row, r) =>
          row.map((cellId, c) => {
            const species = cellId ? SPECIES_BY_ID[cellId] : null;
            const isSelected = selected?.row === r && selected?.col === c;
            const isInvalid = invalidPair === `${r},${c}`;

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                disabled={isGameOver}
                onClick={() => handleCellClick(r, c)}
                aria-label={species?.name ?? 'Case'}
                className={`relative flex items-center justify-center rounded-xl border transition active:scale-95 ${
                  isSelected
                    ? 'scale-105 border-sky-400 bg-sky-500/25 shadow-[0_0_14px_rgba(56,189,248,0.45)]'
                    : isInvalid
                      ? 'border-rose-400 bg-rose-500/25'
                      : 'border-white/10 bg-slate-900/80 hover:border-white/25 hover:bg-slate-800/80'
                }`}
              >
                {species && (
                  <img
                    src={species.sprite}
                    alt={species.name}
                    draggable={false}
                    className="pixelated h-11 w-11 object-contain sm:h-12 sm:w-12"
                  />
                )}
              </button>
            );
          }),
        )}

        {isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-slate-950/85 p-6 text-center backdrop-blur-sm">
            <p className="text-lg font-bold text-white">Fin de la partie !</p>
            <p className="text-sm text-slate-300">
              Score final : <strong className="text-sky-300">{score} pts</strong>
            </p>
            <button
              type="button"
              onClick={resetGame}
              className="rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Rejouer
            </button>
          </div>
        )}
      </div>

      <p className="text-center text-xs font-medium text-sky-300">{statusMsg}</p>
    </div>
  );
}
