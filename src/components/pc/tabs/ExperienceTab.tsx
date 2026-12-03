import { Briefcase, GraduationCap, Languages } from 'lucide-react';
import { education, experiences, languages, profile } from '../../../data/profile';

/** Professional experience, education timeline, and bio tab. */
export function ExperienceTab() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
        <h2 className="text-xl font-bold text-white">À propos</h2>
        <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-sky-400">
          <Briefcase className="h-4 w-4" />
          Expériences professionnelles
        </h3>
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-white">{exp.company}</h4>
                  <p className="text-xs font-medium text-sky-300">{exp.role}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-xs text-slate-300">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-sky-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-violet-400">
            <GraduationCap className="h-4 w-4" />
            Formation
          </h3>
          <div className="space-y-3">
            {education.map((edu) => (
              <div
                key={edu.school}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-white">{edu.school}</h4>
                  <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-violet-300">{edu.degree}</p>
                <p className="mt-2 text-xs text-slate-400">{edu.highlights[0]}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
            <Languages className="h-4 w-4" />
            Langues
          </h3>
          <div className="space-y-2.5 rounded-2xl border border-white/10 bg-slate-900/60 p-4">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center justify-between text-sm">
                <span className="font-semibold text-white">{lang.name}</span>
                <span className="text-xs text-slate-400">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
