import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { triggerVirtualInteract, virtualInput, type VirtualDir } from '../../game/virtualInput';
import { useAppStore } from '../../store/useAppStore';

interface PadBtnProps {
  dir: Exclude<VirtualDir, null>;
  icon: React.ReactNode;
  label: string;
}

function PadButton({ dir, icon, label }: PadBtnProps) {
  const start = (e: React.PointerEvent) => {
    e.preventDefault();
    virtualInput.dir = dir;
  };
  const stop = (e: React.PointerEvent) => {
    e.preventDefault();
    if (virtualInput.dir === dir) virtualInput.dir = null;
  };

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      className="flex h-11 w-11 touch-none items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-slate-100 shadow-lg backdrop-blur-md active:scale-95 active:border-sky-400 active:bg-sky-500/20"
    >
      {icon}
    </button>
  );
}

/** On-screen touch D-pad & action button visible on mobile / coarse-pointer viewports. */
export function MobileControls() {
  const nearbyZone = useAppStore((s) => s.nearbyZone);
  const dialogue = useAppStore((s) => s.dialogue);

  if (dialogue) return null;

  return (
    <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-end justify-between md:hidden">
      <div className="pointer-events-auto grid grid-cols-3 gap-1.5">
        <div />
        <PadButton dir="up" icon={<ArrowUp className="h-4 w-4" />} label="Haut" />
        <div />
        <PadButton dir="left" icon={<ArrowLeft className="h-4 w-4" />} label="Gauche" />
        <PadButton dir="down" icon={<ArrowDown className="h-4 w-4" />} label="Bas" />
        <PadButton dir="right" icon={<ArrowRight className="h-4 w-4" />} label="Droite" />
      </div>

      <button
        type="button"
        onClick={() => triggerVirtualInteract()}
        className={`pointer-events-auto flex h-14 min-w-14 items-center justify-center rounded-full border px-4 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${
          nearbyZone
            ? 'border-sky-400 bg-sky-500/30 text-sky-100 shadow-sky-500/30'
            : 'border-white/15 bg-slate-900/80 text-slate-300'
        }`}
      >
        {nearbyZone ? nearbyZone.label : 'A'}
      </button>
    </div>
  );
}
