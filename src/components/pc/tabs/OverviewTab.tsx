import { ArrowRight, Briefcase, FolderGit2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { profile } from '../../../data/profile';
import { projects } from '../../../data/projects';
import { useAppStore } from '../../../store/useAppStore';

/** Main dashboard tab inside the PC interface. */
export function OverviewTab() {
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setSelectedProjectId = useAppStore((s) => s.setSelectedProjectId);
  const unlockShufflemon = useAppStore((s) => s.unlockShufflemon);

  const featured = projects[0]; // Stockat

  return (
    <div className="space-y-6">
      {/* Hero card */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/95 to-sky-950/50 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Alternance CGI · UniLaSalle RIOC
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-slate-300">
            <MapPin className="h-3 w-3" />
            {profile.location}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {profile.name}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-300 sm:text-base">{profile.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <FolderGit2 className="h-4 w-4" />
            Voir mes projets ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/10"
          >
            Me contacter
          </button>
        </div>
      </section>

      {/* Featured project spotlight (Stockat) */}
      <section className="grid gap-4 lg:grid-cols-3">
        <button
          type="button"
          onClick={() => {
            setSelectedProjectId(featured.id);
            setActiveTab('projects');
          }}
          className="group flex flex-col justify-between rounded-2xl border border-sky-400/25 bg-slate-900/70 p-5 text-left transition hover:border-sky-400/60 hover:bg-slate-900 lg:col-span-2"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
                Projet mis en avant
              </span>
              <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200">
                {featured.status}
              </span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-white">{featured.name}</h2>
            <p className="mt-1 text-sm text-slate-300">{featured.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 group-hover:translate-x-0.5 transition">
            Ouvrir la fiche projet <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        {/* Quick stats & Easter egg card */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                <Briefcase className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Expérience actuelle</p>
                <p className="text-sm font-semibold text-white">CGI · Dev Full Stack</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Formation</p>
                <p className="text-sm font-semibold text-white">Cycle ingénieur RIOC</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={unlockShufflemon}
            className="mt-2 flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-left text-xs text-amber-200 transition hover:border-amber-400/50 hover:bg-amber-500/20"
          >
            <span className="flex items-center gap-2 font-medium">
              <img
                src="./sprites/pokemon/pikachu.png"
                alt=""
                className="pixelated h-6 w-6 object-contain"
              />
              Easter egg : Shufflemon
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Services */}
      <section className="grid gap-3 sm:grid-cols-3">
        {profile.services.map((service) => (
          <div
            key={service.title}
            className="rounded-xl border border-white/10 bg-slate-900/50 p-4"
          >
            <h3 className="text-sm font-semibold text-white">{service.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">{service.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
