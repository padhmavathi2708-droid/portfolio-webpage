import { useRef, type ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Mail, RotateCcw, Upload, User } from 'lucide-react';
import type { EducationDetails } from '../types/portfolio';

interface HeroSectionProps {
  education: EducationDetails;
  profilePhoto: string | null;
  onUpdateProfilePhoto: (photoDataUrl: string | null) => void;
}

export function HeroSection({
  education,
  profilePhoto,
  onUpdateProfilePhoto,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateProfilePhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_70%_55%_at_75%_15%,rgba(124,58,237,0.18),transparent_70%),radial-gradient(ellipse_55%_45%_at_15%_20%,rgba(168,85,247,0.12),transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-violet-300">
              Padhmavathi P. <span className="mx-2 text-slate-500" aria-hidden="true">·</span> AI &amp; ML Student Portfolio
            </p>

            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Aspiring{' '}
              <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-fuchsia-300 bg-clip-text text-transparent">
                AI &amp; Machine Learning
              </span>{' '}
              Developer
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              AI &amp; Data Science Student | Exploring Artificial Intelligence, Machine Learning and Innovation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                Explore My Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#121930] px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-[#17203D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Right Profile Photo Placeholder Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#11182D] p-5 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl"
              />

              <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0D1326] min-h-[290px] sm:min-h-[340px]">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt="Profile portrait of Padhmavathi P."
                    referrerPolicy="no-referrer"
                    className="h-full w-full max-h-[380px] object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-violet-400/30 bg-gradient-to-b from-violet-500/20 via-purple-500/10 to-transparent">
                      <User className="h-14 w-14 text-violet-200/85" strokeWidth={1.4} aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-display text-xl font-semibold text-white">
                      Padhmavathi P.
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Profile Photo Placeholder
                    </p>
                  </div>
                )}
              </div>

              <div className="relative mt-4 flex items-center justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">Padhmavathi P.</p>
                  <p className="truncate text-xs text-slate-400">
                    {education.degree} · {education.pursuingYear}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                    aria-label="Upload profile photo"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#161F3B] px-3 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <Upload className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    {profilePhoto ? 'Change Photo' : 'Upload Photo'}
                  </button>
                  {profilePhoto && (
                    <button
                      type="button"
                      onClick={() => onUpdateProfilePhoto(null)}
                      aria-label="Reset profile photo to placeholder"
                      className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/10 bg-[#121930] px-2.5 text-xs font-medium text-slate-300 transition-colors duration-150 hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Factual Summary Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#0E1428] px-5 py-4">
            <p className="text-xs text-slate-400">Discipline</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              AI &amp; Data Science
            </p>
          </div>
          <div className="bg-[#0E1428] px-5 py-4">
            <p className="text-xs text-slate-400">Academic Program</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              {education.degree} · {education.pursuingYear}
            </p>
          </div>
          <div className="bg-[#0E1428] px-5 py-4">
            <p className="text-xs text-slate-400">Primary Interests</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              AI, ML &amp; Prompt Engineering
            </p>
          </div>
          <div className="bg-[#0E1428] px-5 py-4">
            <p className="text-xs text-slate-400">Featured Projects</p>
            <p className="mt-1 font-display text-sm font-semibold text-white tabular-nums">
              IntentGuard AI · Magnitude Comparator
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Section Marquee Divider */}
      <div className="overflow-hidden border-t border-white/10 bg-[#0D1326] py-3">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap text-xs font-medium text-slate-400">
          {Array.from({ length: 4 }).map((_, idx) => (
            <span key={idx} className="flex items-center gap-8">
              <span>Artificial Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>Machine Learning</span>
              <span aria-hidden="true">·</span>
              <span>Python</span>
              <span aria-hidden="true">·</span>
              <span>Java</span>
              <span aria-hidden="true">·</span>
              <span>Prompt Engineering</span>
              <span aria-hidden="true">·</span>
              <span>Web Development</span>
              <span aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
