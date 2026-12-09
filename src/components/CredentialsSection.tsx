import { useState, type FormEvent } from 'react';
import { Award, Check, GraduationCap, Pencil, RotateCcw, X } from 'lucide-react';
import {
  CERTIFICATIONS_DATA,
  DEFAULT_EDUCATION,
  type EducationDetails,
} from '../types/portfolio';

interface CredentialsSectionProps {
  education: EducationDetails;
  onUpdateEducation: (next: EducationDetails) => void;
}

export function CredentialsSection({
  education,
  onUpdateEducation,
}: CredentialsSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<EducationDetails>(education);

  const startEditing = () => {
    setDraft(education);
    setIsEditing(true);
  };

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    onUpdateEducation({
      collegeName: draft.collegeName.trim() || DEFAULT_EDUCATION.collegeName,
      degree: draft.degree.trim() || DEFAULT_EDUCATION.degree,
      pursuingYear: draft.pursuingYear.trim() || DEFAULT_EDUCATION.pursuingYear,
    });
    setIsEditing(false);
  };

  const handleReset = () => {
    setDraft(DEFAULT_EDUCATION);
    onUpdateEducation(DEFAULT_EDUCATION);
    setIsEditing(false);
  };

  return (
    <section id="credentials" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium text-violet-300 tabular-nums">
            04. Academic &amp; Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Editable Education Card */}
          <div className="rounded-2xl border border-white/10 bg-[#11182D] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Education</h3>
                  <p className="text-xs text-slate-400">Editable academic details</p>
                </div>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#161F3B] px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Pencil className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                  Edit
                </button>
              )}
            </div>

            {!isEditing ? (
              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="text-xs text-slate-400">College Name</dt>
                  <dd className="mt-1 font-display text-base font-semibold leading-snug text-white">
                    {education.collegeName}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-400">Degree</dt>
                    <dd className="mt-1 text-sm font-semibold text-violet-200">
                      {education.degree}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-400">Pursuing Year</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {education.pursuingYear}
                    </dd>
                  </div>
                </div>
              </dl>
            ) : (
              <form onSubmit={handleSave} className="mt-5 space-y-4">
                <label className="block">
                  <span className="text-xs font-medium text-slate-300">College Name</span>
                  <input
                    type="text"
                    required
                    value={draft.collegeName}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, collegeName: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-300">Degree</span>
                    <input
                      type="text"
                      required
                      value={draft.degree}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, degree: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-300">Pursuing Year</span>
                    <input
                      type="text"
                      required
                      value={draft.pursuingYear}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, pursuingYear: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:from-violet-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-white/30"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-400 whitespace-nowrap shrink-0 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Certifications Card */}
          <div className="rounded-2xl border border-white/10 bg-[#11182D] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Certifications</h3>
                <p className="text-xs text-slate-400">Completed coursework &amp; credentials</p>
              </div>
            </div>

            <ul className="mt-5 divide-y divide-white/10">
              {CERTIFICATIONS_DATA.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                >
                  <div>
                    <p className="text-xs font-medium text-violet-300">{cert.issuer}</p>
                    <h4 className="mt-1 font-display text-base font-semibold text-white">
                      {cert.title}
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0 pt-1">
                    {cert.indexLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
