import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../../../data/profile';

/** Direct contact links with one-click email copy. */
export function ContactTab() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* fallback ignored */
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Contact</h2>
        <p className="text-xs text-slate-400">
          Disponible pour discuter projets web, logiciels desktop ou opportunités techniques.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-900/65 p-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400">Email</p>
              <a
                href={`mailto:${profile.links.email}`}
                className="block truncate text-sm font-semibold text-white hover:text-sky-300"
              >
                {profile.links.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Copié
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copier
              </>
            )}
          </button>
        </div>

        <a
          href={`tel:${profile.links.phone.replace(/\s+/g, '')}`}
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/65 p-4 transition hover:border-sky-400/40"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
            <Phone className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Téléphone</p>
            <p className="text-sm font-semibold text-white">{profile.links.phone}</p>
          </div>
        </a>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/65 p-4 transition hover:border-sky-400/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
              <Github className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400">GitHub</p>
              <p className="text-sm font-semibold text-white">github.com/hugodavion</p>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-slate-400" />
        </a>

        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/65 p-4 transition hover:border-sky-400/40"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
              <Linkedin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400">LinkedIn</p>
              <p className="text-sm font-semibold text-white">in/hugodavion</p>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-slate-400" />
        </a>
      </div>
    </div>
  );
}
