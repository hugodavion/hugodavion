import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import {
  projectCategoryLabels,
  projects,
  type Project,
  type ProjectCategory,
} from '../../../data/projects';
import { useAppStore } from '../../../store/useAppStore';

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.thumb) {
    return (
      <div
        className={`relative overflow-hidden bg-slate-950 ${large ? 'h-52 sm:h-64 rounded-2xl' : 'h-36 rounded-xl'}`}
      >
        <img
          src={project.thumb}
          alt={project.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border border-white/10 ${
        large ? 'h-48 sm:h-56 rounded-2xl' : 'h-36 rounded-xl'
      }`}
      style={{
        background: `radial-gradient(circle at 30% 20%, ${project.accent}33, rgba(15, 23, 42, 0.95) 70%)`,
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl border text-lg font-bold tracking-wider text-white shadow-lg"
          style={{
            borderColor: `${project.accent}66`,
            backgroundColor: `${project.accent}22`,
          }}
        >
          {project.monogram}
        </div>
        {project.id === 'stockat' && (
          <span className="rounded-full bg-slate-950/70 px-2.5 py-0.5 text-[11px] text-slate-300">
            Logo en préparation · App v1.3 fonctionnelle
          </span>
        )}
      </div>
    </div>
  );
}

/** Filterable projects gallery + project detail view. */
export function ProjectsTab() {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const selectedId = useAppStore((s) => s.selectedProjectId);
  const setSelectedId = useAppStore((s) => s.setSelectedProjectId);

  const selectedProject = selectedId ? projects.find((p) => p.id === selectedId) : null;

  if (selectedProject) {
    return (
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour aux projets
        </button>

        <ProjectVisual project={selectedProject} large />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold text-white">{selectedProject.name}</h2>
              <span
                className="rounded-full border px-2.5 py-0.5 text-xs font-medium"
                style={{
                  borderColor: `${selectedProject.accent}55`,
                  backgroundColor: `${selectedProject.accent}18`,
                  color: selectedProject.accent,
                }}
              >
                {selectedProject.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-300">{selectedProject.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {selectedProject.liveUrl && (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <ExternalLink className="h-4 w-4" />
                Visiter le site
              </a>
            )}
            {selectedProject.releaseUrl && (
              <a
                href={selectedProject.releaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <Download className="h-4 w-4" />
                Releases Windows
              </a>
            )}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-300">{selectedProject.description}</p>

        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Points clés
          </h3>
          <ul className="mt-3 space-y-2">
            {selectedProject.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {selectedProject.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Projets</h2>
          <p className="text-xs text-slate-400">
            Sélection de mes réalisations desktop, web et gaming.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'desktop', 'web', 'gaming'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                filter === key
                  ? 'bg-sky-500 text-slate-950'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {projectCategoryLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelectedId(project.id)}
            className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/65 p-4 text-left transition hover:border-sky-400/50 hover:bg-slate-900"
          >
            <ProjectVisual project={project} />

            <div className="mt-3.5 flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-white">{project.name}</h3>
              <span
                className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  borderColor: `${project.accent}55`,
                  backgroundColor: `${project.accent}15`,
                  color: project.accent,
                }}
              >
                {project.status}
              </span>
            </div>

            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-300">
              {project.tagline}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
