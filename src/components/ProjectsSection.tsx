import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Binary, ShieldCheck, X } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../types/portfolio';

function MagnitudeComparatorInteractive() {
  const [valueA, setValueA] = useState<string>('12');
  const [valueB, setValueB] = useState<string>('8');

  const numA = Number(valueA);
  const numB = Number(valueB);
  const isValid =
    valueA.trim() !== '' &&
    valueB.trim() !== '' &&
    Number.isFinite(numA) &&
    Number.isFinite(numB);

  let comparisonLabel = 'Enter two valid numbers';
  let symbol = '—';

  if (isValid) {
    if (numA > numB) {
      comparisonLabel = 'A is greater than B';
      symbol = 'A > B';
    } else if (numA < numB) {
      comparisonLabel = 'A is less than B';
      symbol = 'A < B';
    } else {
      comparisonLabel = 'A is equal to B';
      symbol = 'A = B';
    }
  }

  const formatBinary = (num: number) => {
    if (!Number.isInteger(num) || num < 0 || num > 65535) return 'N/A (0–65535 int)';
    return num.toString(2).padStart(4, '0');
  };

  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-[#0B1020] p-4 sm:p-5">
      <p className="text-xs font-medium text-violet-300">
        Interactive Magnitude Comparator Preview
      </p>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs text-slate-400">Input A</span>
          <input
            type="number"
            value={valueA}
            onChange={(e) => setValueA(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/15 bg-[#11182D] px-3 py-2 font-mono text-sm text-white tabular-nums focus:border-violet-400 focus:outline-none"
          />
          {isValid && (
            <span className="mt-1 block font-mono text-xs text-slate-400 tabular-nums">
              Binary: {formatBinary(numA)}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs text-slate-400">Input B</span>
          <input
            type="number"
            value={valueB}
            onChange={(e) => setValueB(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/15 bg-[#11182D] px-3 py-2 font-mono text-sm text-white tabular-nums focus:border-violet-400 focus:outline-none"
          />
          {isValid && (
            <span className="mt-1 block font-mono text-xs text-slate-400 tabular-nums">
              Binary: {formatBinary(numB)}
            </span>
          )}
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-violet-400/25 bg-violet-500/10 px-4 py-3">
        <span className="text-sm font-medium text-slate-200">{comparisonLabel}</span>
        <span className="font-mono text-sm font-semibold text-violet-300 tabular-nums">
          {symbol}
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-violet-300 tabular-nums">
            03. Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Applied projects exploring intelligent digital risk awareness and interactive web engineering.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => {
            const hasFailed = failedImages[project.id];
            const FallbackIcon = project.hasInteractiveComparator ? Binary : ShieldCheck;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11182D] transition-all duration-200 hover:-translate-y-1 hover:border-violet-400/50"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-[#0D1326]">
                  {!hasFailed ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-900/40 via-[#0E1428] to-purple-900/30 p-6 text-center">
                      <FallbackIcon className="h-10 w-10 text-violet-300" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11182D]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-slate-400 tabular-nums">
                      {project.indexLabel} <span className="mx-1.5" aria-hidden="true">·</span> {project.domain}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-violet-300">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-slate-400">
                      {project.hasInteractiveComparator ? 'Includes live comparator' : 'System overview'}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11182D] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-violet-300 tabular-nums">
                  {selectedProject.indexLabel} <span className="mx-1.5" aria-hidden="true">·</span> {selectedProject.domain}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-300">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0B1020] text-slate-300 transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!failedImages[selectedProject.id] && (
              <div className="mt-5 aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#0B1020]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {selectedProject.description}
            </p>

            <div className="mt-5 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold text-slate-300">Key Focus Areas</p>
              <ul className="mt-3 space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="text-sm text-slate-300 flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 rounded-full bg-violet-400 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProject.hasInteractiveComparator && <MagnitudeComparatorInteractive />}
          </div>
        </div>
      )}
    </section>
  );
}
