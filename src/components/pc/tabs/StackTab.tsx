import { skillCategoryLabels, skills, type Skill } from '../../../data/profile';

const ORDERED_CATEGORIES: Skill['category'][] = [
  'fullstack',
  'frontend',
  'backend',
  'languages',
  'game',
  'network',
  'tools',
];

/** Categorized technical stack overview. */
export function StackTab() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Stack & Compétences</h2>
        <p className="text-xs text-slate-400">
          Technologies utilisées en alternance, en école d’ingénieur et sur mes projets personnels.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {ORDERED_CATEGORIES.map((category) => {
          const items = skills.filter((s) => s.category === category);
          return (
            <div
              key={category}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                {skillCategoryLabels[category]}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
