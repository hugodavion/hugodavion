import { create } from 'zustand';
import type { InteractiveZone } from '../data/roomConfig';

export type AppPhase = 'room' | 'entering-pc' | 'pc' | 'leaving-pc';

export type PcTabId =
  | 'overview'
  | 'projects'
  | 'experience'
  | 'stack'
  | 'contact'
  | 'terminal'
  | 'shufflemon';

export interface DialogueState {
  speaker: string;
  lines: string[];
  index: number;
}

interface AppState {
  phase: AppPhase;
  /** Currently focused desktop window, or null when viewing the desktop hub itself. */
  activeTab: PcTabId | null;
  selectedProjectId: string | null;
  nearbyZone: InteractiveZone | null;
  dialogue: DialogueState | null;
  soundEnabled: boolean;
  hasMovedInRoom: boolean;
  shufflemonBestScore: number;

  setPhase: (phase: AppPhase) => void;
  openPc: (initialTab?: PcTabId | null) => void;
  closePc: () => void;
  setActiveTab: (tab: PcTabId | null) => void;
  setSelectedProjectId: (id: string | null) => void;
  setNearbyZone: (zone: InteractiveZone | null) => void;
  openDialogue: (speaker: string, lines: string[]) => void;
  advanceDialogue: () => void;
  closeDialogue: () => void;
  toggleSound: () => void;
  markMovedInRoom: () => void;
  unlockShufflemon: () => void;
  recordShufflemonScore: (score: number) => void;
}

const BEST_SCORE_KEY = 'hugodavion-v2-shufflemon-best';

function readBestScore(): number {
  try {
    const raw = localStorage.getItem(BEST_SCORE_KEY);
    return raw ? Math.max(0, Number.parseInt(raw, 10) || 0) : 0;
  } catch {
    return 0;
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  phase: 'room',
  activeTab: null,
  selectedProjectId: null,
  nearbyZone: null,
  dialogue: null,
  soundEnabled: true,
  hasMovedInRoom: false,
  shufflemonBestScore: readBestScore(),

  setPhase: (phase) => set({ phase }),

  openPc: (initialTab = null) =>
    set({
      phase: 'entering-pc',
      dialogue: null,
      activeTab: initialTab,
    }),

  closePc: () => set({ phase: 'leaving-pc', activeTab: null }),

  setActiveTab: (activeTab) =>
    set({
      activeTab,
      selectedProjectId: activeTab === 'projects' ? get().selectedProjectId : null,
    }),

  setSelectedProjectId: (selectedProjectId) => set({ selectedProjectId }),

  setNearbyZone: (nearbyZone) => set({ nearbyZone }),

  openDialogue: (speaker, lines) => {
    if (lines.length === 0) return;
    set({ dialogue: { speaker, lines, index: 0 } });
  },

  advanceDialogue: () => {
    const current = get().dialogue;
    if (!current) return;
    if (current.index + 1 < current.lines.length) {
      set({ dialogue: { ...current, index: current.index + 1 } });
    } else {
      set({ dialogue: null });
    }
  },

  closeDialogue: () => set({ dialogue: null }),

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

  markMovedInRoom: () => {
    if (!get().hasMovedInRoom) set({ hasMovedInRoom: true });
  },

  unlockShufflemon: () => set({ activeTab: 'shufflemon' }),

  recordShufflemonScore: (score) => {
    if (score <= get().shufflemonBestScore) return;
    try {
      localStorage.setItem(BEST_SCORE_KEY, String(score));
    } catch {
      /* ignore storage errors */
    }
    set({ shufflemonBestScore: score });
  },
}));
