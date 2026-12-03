import { AnimatePresence } from 'motion/react';
import { PcShell } from './components/pc/PcShell';
import { RoomViewport } from './components/room/RoomViewport';
import { useAppStore } from './store/useAppStore';

/** Root orchestrator pairing the persistent Phaser bedroom scene with the tabbed PC overlay. */
export function App() {
  const phase = useAppStore((s) => s.phase);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0e14]">
      <RoomViewport />

      <AnimatePresence>{phase === 'pc' && <PcShell />}</AnimatePresence>
    </div>
  );
}
