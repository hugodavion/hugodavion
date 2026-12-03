import { useEffect, useRef, useState } from 'react';
import { profile } from '../../../data/profile';
import { projects } from '../../../data/projects';
import { useAppStore } from '../../../store/useAppStore';

interface Entry {
  id: number;
  command?: string;
  lines: string[];
}

const WELCOME: Entry = {
  id: 0,
  lines: [
    'DavionOS Shell v2.0 — tape "help" pour voir les commandes disponibles.',
    'Astuce : essaie "shufflemon" pour lancer le mini-jeu caché.',
  ],
};

/** Lightweight interactive terminal tab for quick navigation and easter eggs. */
export function TerminalTab() {
  const [entries, setEntries] = useState<Entry[]>([WELCOME]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setSelectedProjectId = useAppStore((s) => s.setSelectedProjectId);
  const unlockShufflemon = useAppStore((s) => s.unlockShufflemon);
  const closePc = useAppStore((s) => s.closePc);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    let lines: string[] = [];

    switch (cmd) {
      case 'help':
        lines = [
          'help              — affiche cette aide',
          'whoami            — identité et poste actuel',
          'projects          — liste des projets',
          'open <id>         — ouvre la fiche (stockat, bulletonsite, miga, mylittleleague)',
          'stack             — ouvre l’onglet compétences',
          'contact           — affiche les coordonnées',
          'shufflemon        — lance le mini-jeu Shufflemon (easter egg)',
          'clear             — nettoie le terminal',
          'exit              — retourne dans la chambre',
        ];
        break;
      case 'whoami':
        lines = [`${profile.name} — ${profile.title}`, profile.tagline];
        break;
      case 'projects':
        lines = projects.map((p) => `• ${p.id.padEnd(15)} ${p.name} (${p.status})`);
        break;
      case 'open': {
        const target = projects.find((p) => p.id === args[0]);
        if (target) {
          setSelectedProjectId(target.id);
          setActiveTab('projects');
          lines = [`Ouverture de ${target.name}…`];
        } else {
          lines = [`Projet introuvable. Essaye : ${projects.map((p) => p.id).join(', ')}`];
        }
        break;
      }
      case 'stack':
        setActiveTab('stack');
        lines = ['Ouverture de la stack…'];
        break;
      case 'contact':
        lines = [
          `Email    : ${profile.links.email}`,
          `GitHub   : ${profile.links.github}`,
          `LinkedIn : ${profile.links.linkedin}`,
        ];
        break;
      case 'shufflemon':
        unlockShufflemon();
        lines = ['Lancement de Shufflemon…'];
        break;
      case 'clear':
        setEntries([]);
        return;
      case 'exit':
      case 'shutdown':
        closePc();
        return;
      default:
        lines = [`Commande inconnue : "${cmd}". Tape "help" pour la liste.`];
    }

    setEntries((prev) => [...prev, { id: Date.now(), command: trimmed, lines }]);
  };

  return (
    <div className="flex h-[58vh] flex-col rounded-2xl border border-white/10 bg-[#070a10] p-4 font-mono text-xs sm:text-sm">
      <div className="pc-scroll flex-1 space-y-3 overflow-y-auto pr-1">
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.command && (
              <div className="flex items-center gap-2 text-sky-400">
                <span className="text-emerald-400">hugo@pc:~$</span>
                <span className="text-slate-100">{entry.command}</span>
              </div>
            )}
            {entry.lines.map((line, idx) => (
              <p key={idx} className="whitespace-pre-wrap text-slate-300">
                {line}
              </p>
            ))}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
        className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3"
      >
        <span className="text-emerald-400">hugo@pc:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Tape "help" ou "shufflemon"...'
          autoFocus
          className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
