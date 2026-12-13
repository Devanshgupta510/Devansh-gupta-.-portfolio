import React from 'react';
import { Award, CheckCircle } from 'lucide-react';
import { EXPERIENCE_DATA, PERSONAL_INFO } from '../../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-28 px-6 sm:px-8 border-t border-white/5 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>02. Track Record & Engineering Tenure</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display mb-3">
              Experience
            </h2>
            <p className="text-base text-neutral-400 max-w-xl">
              An intensive period of continuous hands-on software development, competitive algorithmic practice, and modern technology implementations.
            </p>
          </div>

          {/* Experience Tenure Showcase Box (1.5+ Years of Experience) */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_25px_rgba(6,182,212,0.1)] flex items-center gap-3.5 shrink-0 self-start sm:self-auto">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {PERSONAL_INFO.experienceYears}
              </div>
              <div className="text-[11px] font-mono text-neutral-400">
                Practical Software & AI Development
              </div>
            </div>
          </div>
        </div>

        {/* Structured Experience Pillars */}
        <div className="space-y-6">
          {EXPERIENCE_DATA.map((item) => (
            <div
              key={item.title}
              className="p-7 sm:p-8 rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-cyan-500/30 transition-all backdrop-blur-sm relative group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  {/* Clean unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-400 mb-1.5">
                    <span>{item.domain}</span>
                    <span aria-hidden="true" className="text-neutral-600">·</span>
                    <span className="text-neutral-400">{item.timeframe}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-5">
                {item.summary}
              </p>

              {/* Accomplishment highlights */}
              <div className="space-y-2 mb-5">
                {item.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Technologies: unboxed text with subtle separators */}
              <div className="pt-3 border-t border-white/5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-neutral-400">
                <span className="text-neutral-500">Tech Stack:</span>
                {item.technologies.map((tech, tIdx) => (
                  <React.Fragment key={tech}>
                    <span className="text-neutral-300">{tech}</span>
                    {tIdx < item.technologies.length - 1 && (
                      <span className="text-neutral-600">/</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
