import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bot,
  Brain,
  Code2,
  Cpu,
  Globe,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SKILLS_DATA, type SkillCategory } from '../types/portfolio';

const FILTER_TABS: SkillCategory[] = ['All', 'Languages', 'Web', 'AI & Prompting'];

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  python: Terminal,
  c: Cpu,
  java: Code2,
  html: Globe,
  ai: Brain,
  ml: Bot,
  'prompt-engineering': Sparkles,
};

export function AboutSkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory);

  return (
    <>
      {/* About Me */}
      <section id="about" className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-violet-300 tabular-nums">
                01. Overview
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                About Me
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                I am an enthusiastic Artificial Intelligence and Data Science student passionate about exploring AI, Machine Learning, and building useful technology projects. I enjoy turning foundational programming concepts into clear, practical applications while continuously strengthening my problem-solving skills across software development and intelligent systems.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    AI &amp; Machine Learning
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Studying core intelligent system concepts, data science workflows, and structured prompt design.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Programming Foundations
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Practicing algorithmic thinking and object-oriented development in Python, C, and Java.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Web &amp; Practical Projects
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Building clean web interfaces and practical student technology projects for real use cases.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium text-violet-300 tabular-nums">
                02. Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                Skills &amp; Technologies
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#11182D] p-1 self-start md:self-auto"
            >
              {FILTER_TABS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((skill) => {
              const Icon = SKILL_ICON_MAP[skill.id] ?? Code2;
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#11182D] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-[#151E38]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300 transition-colors duration-150 group-hover:border-violet-400/45 group-hover:bg-violet-500/20 group-hover:text-violet-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-semibold text-white">
                        {skill.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">{skill.category}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                    {skill.indexLabel}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
