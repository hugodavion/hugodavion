import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  FolderGit2,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  Maximize2,
  Minimize2,
  Minus,
  Power,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { useAppStore, type PcTabId } from '../../store/useAppStore';
import { ContactTab } from './tabs/ContactTab';
import { ExperienceTab } from './tabs/ExperienceTab';
import { OverviewTab } from './tabs/OverviewTab';
import { ProjectsTab } from './tabs/ProjectsTab';
import { ShufflemonTab } from './tabs/ShufflemonTab';
import { StackTab } from './tabs/StackTab';
import { TerminalTab } from './tabs/TerminalTab';

interface DesktopAppDef {
  id: PcTabId;
  label: string;
  windowTitle: string;
  accent: string;
  icon: React.ReactNode;
}

const DESKTOP_APPS: DesktopAppDef[] = [
  {
    id: 'overview',
    label: 'Profil',
    windowTitle: 'Hugo Davion — Accueil',
    accent: '#38bdf8',
    icon: <Home className="h-5 w-5 text-sky-300" />,
  },
  {
    id: 'projects',
    label: 'Projets',
    windowTitle: 'Explorateur — Projets',
    accent: '#60a5fa',
    icon: <FolderGit2 className="h-5 w-5 text-blue-300" />,
  },
  {
    id: 'experience',
    label: 'Parcours',
    windowTitle: 'Parcours & Formation',
    accent: '#a78bfa',
    icon: <Briefcase className="h-5 w-5 text-violet-300" />,
  },
  {
    id: 'stack',
    label: 'Stack',
    windowTitle: 'Compétences & Outils',
    accent: '#34d399',
    icon: <Layers className="h-5 w-5 text-emerald-300" />,
  },
  {
    id: 'contact',
    label: 'Contact',
    windowTitle: 'Contact & Réseaux',
    accent: '#f472b6',
    icon: <Mail className="h-5 w-5 text-pink-300" />,
  },
  {
    id: 'terminal',
    label: 'Terminal',
    windowTitle: 'DavionOS Shell',
    accent: '#94a3b8',
    icon: <Terminal className="h-5 w-5 text-slate-200" />,
  },
  {
    id: 'shufflemon',
    label: 'Shufflemon',
    windowTitle: 'Shufflemon — Easter Egg',
    accent: '#facc15',
    icon: (
      <img
        src="./sprites/pokemon/pikachu.png"
        alt="Shufflemon"
        className="pixelated h-7 w-7 object-contain"
      />
    ),
  },
];

function formatClock(date: Date) {
  return {
    time: date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    day: date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
  };
}

/**
 * Full PC Desktop Hub OS:
 * Wallpaper, desktop icons, ambient status widgets, focusable app window,
 * Start menu, and bottom taskbar with quick return to the Pokémon bedroom.
 */
export function PcShell() {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setSelectedProjectId = useAppStore((s) => s.setSelectedProjectId);
  const closePc = useAppStore((s) => s.closePc);
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const toggleSound = useAppStore((s) => s.toggleSound);

  const [maximized, setMaximized] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const [now, setNow] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setNow(formatClock(new Date())), 15_000);
    return () => window.clearInterval(id);
  }, []);

  // Keyboard shortcuts: Escape closes active window first, then returns to the bedroom.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA';

      if (e.key === 'Escape') {
        e.preventDefault();
        if (startOpen) {
          setStartOpen(false);
        } else if (activeTab) {
          setActiveTab(null);
        } else {
          closePc();
        }
        return;
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;
      const idx = Number.parseInt(e.key, 10) - 1;
      if (idx >= 0 && idx < 6) {
        setStartOpen(false);
        setActiveTab(DESKTOP_APPS[idx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, closePc, setActiveTab, startOpen]);

  const activeApp = activeTab ? DESKTOP_APPS.find((a) => a.id === activeTab) ?? null : null;
  const featured = projects[0]; // Stockat

  const openApp = (id: PcTabId) => {
    setStartOpen(false);
    setActiveTab(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-[#0a0f1c]"
    >
      {/* Desktop Wallpaper Layer */}
      <div
        onClick={() => setStartOpen(false)}
        className="relative flex-1 overflow-hidden bg-[radial-gradient(ellipse_at_20%_18%,rgba(56,189,248,0.22),transparent_48%),radial-gradient(ellipse_at_82%_76%,rgba(139,92,246,0.2),transparent_52%),linear-gradient(160deg,#090d16_0%,#0f172a_55%,#0b1120_100%)]"
      >
        {/* Subtle desktop grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.6) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />

        {/* Desktop Icons Grid (left side) */}
        <div className="relative z-10 grid h-full grid-cols-1 gap-6 p-4 sm:grid-cols-[auto_1fr] sm:p-6">
          <div className="grid auto-rows-min grid-cols-4 content-start gap-2 sm:grid-cols-2 sm:gap-3 md:grid-cols-1">
            {DESKTOP_APPS.map((app) => {
              const isSelected = activeTab === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => openApp(app.id)}
                  className={`group flex w-20 flex-col items-center gap-1.5 rounded-2xl p-2.5 text-center transition ${
                    isSelected
                      ? 'bg-sky-500/20 ring-1 ring-sky-400/50'
                      : 'hover:bg-white/10 focus-visible:bg-white/10'
                  }`}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-slate-900/75 shadow-lg backdrop-blur-md transition group-hover:scale-105 group-hover:border-white/30"
                    style={{ boxShadow: `0 8px 20px ${app.accent}1f` }}
                  >
                    {app.icon}
                  </div>
                  <span className="text-[11px] font-medium leading-tight text-slate-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                    {app.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Hub Widgets (right / center area visible when on the desktop) */}
          <div className="pointer-events-none hidden flex-col items-end justify-between sm:flex">
            {/* Top-right Clock & Profile Widget */}
            <div className="pointer-events-auto w-72 rounded-2xl border border-white/10 bg-slate-950/55 p-5 text-right shadow-2xl backdrop-blur-md">
              <p className="font-mono text-4xl font-semibold tracking-tight text-white">
                {now.time}
              </p>
              <p className="mt-1 text-xs capitalize text-slate-400">{now.day}</p>

              <div className="mt-4 border-t border-white/10 pt-3 text-left">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span className="text-xs font-semibold text-white">{profile.name}</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-300">
                  Alternance CGI · UniLaSalle RIOC (2025 – 2028)
                </p>
              </div>
            </div>

            {/* Bottom-right Quick Spotlight Widget (Stockat) */}
            <button
              type="button"
              onClick={() => {
                setSelectedProjectId(featured.id);
                openApp('projects');
              }}
              className="pointer-events-auto group w-72 rounded-2xl border border-sky-400/25 bg-slate-950/60 p-4 text-left shadow-2xl backdrop-blur-md transition hover:border-sky-400/60 hover:bg-slate-900/80"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold text-sky-300">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  Projet principal
                </span>
                <span className="text-slate-400">v1.3</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-white">{featured.name}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">{featured.tagline}</p>
            </button>
          </div>
        </div>

        {/* Active Application Window */}
        <AnimatePresence>
          {activeApp && (
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={`absolute z-20 flex flex-col overflow-hidden border border-white/15 bg-[#0d121d]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl ${
                maximized
                  ? 'inset-2 rounded-xl sm:inset-3'
                  : 'inset-x-2 top-3 bottom-3 mx-auto max-w-4xl rounded-2xl sm:inset-x-6 sm:top-6 sm:bottom-6'
              }`}
            >
              {/* Window Title Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-slate-950/90 px-4 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/5">
                    {activeApp.icon}
                  </span>
                  <span className="truncate text-xs font-semibold text-slate-100 sm:text-sm">
                    {activeApp.windowTitle}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab(null)}
                    aria-label="Réduire vers le bureau"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaximized((m) => !m)}
                    aria-label={maximized ? 'Restaurer' : 'Agrandir'}
                    className="hidden h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white sm:flex"
                  >
                    {maximized ? (
                      <Minimize2 className="h-3.5 w-3.5" />
                    ) : (
                      <Maximize2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab(null)}
                    aria-label="Fermer la fenêtre"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/20 hover:text-rose-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Window Body */}
              <div className="pc-scroll flex-1 overflow-y-auto p-4 sm:p-6">
                {activeApp.id === 'overview' && <OverviewTab />}
                {activeApp.id === 'projects' && <ProjectsTab />}
                {activeApp.id === 'experience' && <ExperienceTab />}
                {activeApp.id === 'stack' && <StackTab />}
                {activeApp.id === 'contact' && <ContactTab />}
                {activeApp.id === 'terminal' && <TerminalTab />}
                {activeApp.id === 'shufflemon' && <ShufflemonTab />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Menu Popover */}
        <AnimatePresence>
          {startOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.14 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-3 left-3 z-30 w-72 rounded-2xl border border-white/15 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2.5">
                <div>
                  <p className="text-xs font-bold text-white">DavionOS</p>
                  <p className="text-[11px] text-slate-400">{profile.name}</p>
                </div>
                <span className="rounded-full bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                  v2.0
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {DESKTOP_APPS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => openApp(app.id)}
                    className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/10"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                      {app.icon}
                    </span>
                    <span className="truncate">{app.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-2.5 border-t border-white/10 pt-2.5">
                <button
                  type="button"
                  onClick={closePc}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20"
                >
                  <Power className="h-3.5 w-3.5" />
                  Éteindre et retourner dans la chambre
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom PC Taskbar */}
      <footer className="relative z-30 flex items-center justify-between gap-2 border-t border-white/10 bg-slate-950/95 px-3 py-2 backdrop-blur-xl">
        {/* Start button */}
        <button
          type="button"
          onClick={() => setStartOpen((s) => !s)}
          className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            startOpen
              ? 'bg-sky-500/25 text-sky-100 ring-1 ring-sky-400/40'
              : 'bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          <LayoutGrid className="h-4 w-4 text-sky-400" />
          <span className="hidden sm:inline">Démarrer</span>
        </button>

        {/* Pinned Taskbar Apps */}
        <div className="pc-scroll flex items-center gap-1 overflow-x-auto">
          {DESKTOP_APPS.map((app) => {
            const isOpen = activeTab === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => openApp(isOpen ? app.id : app.id)}
                title={app.label}
                className={`relative flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition ${
                  isOpen
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:bg-white/10 hover:text-slate-100'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center">{app.icon}</span>
                <span className="hidden md:inline">{app.label}</span>
                {isOpen && (
                  <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-sky-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* System Tray & Power Off */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Couper le son' : 'Activer le son'}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <span className="hidden font-mono text-xs text-slate-300 sm:inline">{now.time}</span>

          <button
            type="button"
            onClick={closePc}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition hover:border-rose-400/60 hover:bg-rose-500/20"
          >
            <Power className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Chambre</span>
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
