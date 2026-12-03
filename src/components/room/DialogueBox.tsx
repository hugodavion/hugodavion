import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { playDialogueSfx } from '../../game/audio/retroSfx';

/** Retro Pokémon-inspired dialogue box shown when inspecting room furniture. */
export function DialogueBox() {
  const dialogue = useAppStore((s) => s.dialogue);
  const advanceDialogue = useAppStore((s) => s.advanceDialogue);

  return (
    <AnimatePresence>
      {dialogue && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-auto absolute inset-x-4 bottom-6 z-30 mx-auto max-w-xl"
        >
          <button
            type="button"
            onClick={() => {
              playDialogueSfx();
              advanceDialogue();
            }}
            className="w-full rounded-2xl border-2 border-slate-200/80 bg-slate-950/95 p-4 text-left shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:border-sky-300"
          >
            <div className="mb-1.5 flex items-center justify-between">
              <span
                className="text-[10px] uppercase tracking-wider text-sky-400"
                style={{ fontFamily: 'var(--font-pixel)' }}
              >
                {dialogue.speaker}
              </span>
              <span className="text-xs text-slate-400">
                {dialogue.index + 1} / {dialogue.lines.length}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
              {dialogue.lines[dialogue.index]}
            </p>

            <div className="mt-2 flex items-center justify-end gap-1 text-xs font-medium text-sky-300">
              <span>{dialogue.index + 1 < dialogue.lines.length ? 'Suivant' : 'Fermer'}</span>
              <ChevronRight className="h-3.5 w-3.5 animate-pulse" />
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
