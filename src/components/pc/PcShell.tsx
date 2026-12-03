import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  FolderGit2,
  Gamepad2,
  Home,
  Layers,
  Mail,
  Power,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAppStore, type PcTabId } from '../../store/useAppStore';
import { ContactTab } from './tabs/ContactTab';
import { ExperienceTab } from './tabs/ExperienceTab';
import { OverviewTab } from './tabs/OverviewTab';
import { ProjectsTab } from './tabs/ProjectsTab';
import { ShufflemonTab } from './tabs/ShufflemonTab';
import { StackTab } from './tabs/StackTab';
import { TerminalTab } from './tabs/TerminalTab';

interface TabDef {
  id: PcTabId;
  label: string;
  icon: React.ReactNode;
}

const CORE_TABS: TabDef[] = [
  { id: 'overview', label: 'Accueil', icon: <Home className="h-3.5 w-3.5" /> },
  { id: 'projects', label: 'Projets', icon: <FolderGit2 className="h-3.5 w-3.5" /> },
  { id: 'experience', label: 'Parcours', icon: <Briefcase className="h-3.5 w-3.5" /> },
  { id: 'stack', label: 'Stack', icon: <Layers className="h-3.5 w-3.5" /> },
  { id: 'contact', label: 'Contact', icon: <Mail className="h-3.5 w-3.5" /> },
  { id: 'terminal', label: 'Terminal', icon: <Terminal className="h-3.5 w-3.5" /> },
];

/** Modern computer / tabbed-OS portfolio shell displayed when using the bedroom PC. */
export function PcShell() {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const closePc = useAppStore((s) => s.closePc);
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const shufflemonUnlocked = useAppStore((s) => s.shufflemonUnlocked);
  const unlockShufflemon = useAppStore((s) => s.unlockShufflemon);

  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    }, 15_000);
    return () => window.clearInterval(id);
  }, []);

  // Keyboard shortcuts: Escape returns to the room, 1-6 switch core tabs.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

      if (e.key === 'Escape') {
        e.preventDefault();
        closePc();
        return;
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;
      const idx = Number.parseInt(e.key, 10) - 1;
      if (idx >= 0 && idx < CORE_TABS.length) {
        setActiveTab(CORE_TABS[idx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closePc, setActiveTab]);

  const tabs: TabDef[] = shufflemonUnlocked
    ? [
        ...CORE_TABS,
        { id: 'shufflemon', label: 'Shufflemon', icon: <Gamepad2 className="h-3.5 w-3.5 text-amber-300" /> },
      ]
    : CORE_TABS;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/90 p-2 backdrop-blur-md sm:p-5"
    >
      {/* Computer monitor frame */}
      <div className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0d111a] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        {/* Top OS titlebar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-slate-950/90 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={closePc}
                aria-label="Retourner dans la chambre"
                className="h-3 w-3 rounded-full bg-rose-500/90 transition hover:bg-rose-400"
              />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-semibold text-slate-200">DavionOS</span>
              <span className="hidden text-slate-600 sm:inline">/</span>
              <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
                hugodavion.vercel.app
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={unlockShufflemon}
              title="Easter egg : Shufflemon"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-500/10 text-amber-300 transition hover:border-amber-400/50 hover:bg-amber-500/20"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Couper le son' : 'Activer le son'}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            <span className="hidden font-mono text-xs text-slate-400 sm:inline">{clock}</span>

            <button
              type="button"
              onClick={closePc}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-200 transition hover:border-rose-400/60 hover:bg-rose-500/20"
            >
              <Power className="h-3.5 w-3.5" />
              <span>Chambre</span>
            </button>
          </div>
        </div>

        {/* Tab bar */}
        <nav
          aria-label="Onglets du portfolio"
          className="pc-scroll flex items-center gap-1 overflow-x-auto border-b border-white/10 bg-slate-900/70 px-3 py-2"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-sky-500/20 text-sky-200 ring-1 ring-inset ring-sky-400/40'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active tab viewport */}
        <main className="pc-scroll flex-1 overflow-y-auto p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              {activeTab === 'overview' && <OverviewTab />}
              {activeTab === 'projects' && <ProjectsTab />}
              {activeTab === 'experience' && <ExperienceTab />}
              {activeTab === 'stack' && <StackTab />}
              {activeTab === 'contact' && <ContactTab />}
              {activeTab === 'terminal' && <TerminalTab />}
              {activeTab === 'shufflemon' && <ShufflemonTab />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Subtle status bar */}
        <footer className="hidden items-center justify-between border-t border-white/10 bg-slate-950/80 px-4 py-1.5 text-[11px] text-slate-500 sm:flex">
          <span>Raccourcis : touches 1–6 pour naviguer · Échap pour retourner dans la chambre</span>
          <span>Hugo Davion · Portfolio v2</span>
        </footer>
      </div>
    </motion.div>
  );
}
