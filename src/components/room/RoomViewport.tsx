import { useEffect, useRef } from 'react';
import { Monitor, Volume2, VolumeX } from 'lucide-react';
import { createRoomGame } from '../../game/createRoomGame';
import { useAppStore } from '../../store/useAppStore';
import { DialogueBox } from './DialogueBox';
import { MobileControls } from './MobileControls';

/** Full-viewport host for the Phaser 3 bedroom scene plus minimal HUD controls. */
export function RoomViewport() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const phase = useAppStore((s) => s.phase);
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const openPc = useAppStore((s) => s.openPc);
  const hasMovedInRoom = useAppStore((s) => s.hasMovedInRoom);
  const nearbyZone = useAppStore((s) => s.nearbyZone);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const game = createRoomGame(el);
    return () => {
      game.destroy(true);
    };
  }, []);

  const showRoomHud = phase === 'room';

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#1a2234_0%,#0b0e14_72%)]">
      {/* Phaser canvas container */}
      <div
        ref={hostRef}
        className="pixelated h-full w-full max-h-[92vh] max-w-[96vw] sm:max-h-[88vh] sm:max-w-[92vw]"
      />

      {/* Minimal top HUD */}
      {showRoomHud && (
        <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4 sm:p-5">
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/10 bg-slate-950/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span className="text-sm font-semibold tracking-tight text-slate-100">Hugo Davion</span>
            <span className="hidden text-xs text-slate-400 sm:inline">· Chambre</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Couper le son' : 'Activer le son'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-950/75 text-slate-300 backdrop-blur-md transition hover:border-white/25 hover:text-white"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => openPc('overview')}
              className="flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-100 shadow-lg shadow-sky-950/40 backdrop-blur-md transition hover:border-sky-300 hover:bg-sky-500/25 sm:text-sm"
            >
              <Monitor className="h-4 w-4 text-sky-300" />
              <span>Ouvrir le PC</span>
            </button>
          </div>
        </header>
      )}

      {/* Subtle onboarding hint that fades once the user starts exploring */}
      {showRoomHud && !hasMovedInRoom && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-xs text-slate-300 shadow-xl backdrop-blur-md md:flex">
          <span>
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">ZQSD</kbd> /{' '}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">Flèches</kbd> ou{' '}
            <span className="text-sky-300">clic</span> pour te déplacer
          </span>
          <span className="text-slate-600">•</span>
          <span>
            Va au <strong className="text-sky-300">PC</strong> (en bas à gauche) +{' '}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">E</kbd>
          </span>
        </div>
      )}

      {/* Quick interact hint on desktop when near PC */}
      {showRoomHud && hasMovedInRoom && nearbyZone?.id === 'pc' && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-sky-400/40 bg-slate-950/85 px-4 py-1.5 text-xs font-medium text-sky-200 shadow-xl backdrop-blur-md md:flex">
          Appuie sur <kbd className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-sky-100">E</kbd> ou clique sur le PC pour ouvrir le portfolio
        </div>
      )}

      {showRoomHud && <DialogueBox />}
      {showRoomHud && <MobileControls />}
    </div>
  );
}
