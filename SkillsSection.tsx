import React, { useState } from 'react';
import { SKILLS_DATA } from '../../data/portfolioData';
import { Terminal, BrainCircuit, Layout, Wrench, Sparkles } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'Languages & DSA', label: 'Languages & DSA' },
    { id: 'AI & Machine Learning', label: 'AI / ML & GenAI' },
    { id: 'Web & Frontend', label: 'Web Engineering' },
    { id: 'Tools & Systems', label: 'Version Control & Tools' },
  ];

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative py-28 px-6 sm:px-8 border-t border-white/5 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>03. Core Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display mb-3">
              Technical Skills
            </h2>
            <p className="text-base text-neutral-400 max-w-xl">
              Foundation in low-level systems, algorithmic problem solving, artificial intelligence pipelines, and responsive web applications.
            </p>
          </div>

          {/* Interactive Filter Tabs (Functional segmented buttons) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-neutral-900/80 border border-white/10 rounded-xl backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(6,182,212,0.2)]'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-6 rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-cyan-500/30 transition-all backdrop-blur-sm group hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-white font-display group-hover:text-cyan-300 transition-colors">
                  {skill.name}
                </h3>
                {/* Unboxed level indicator */}
                <span className="text-xs font-mono text-cyan-400/90">
                  {skill.level}
                </span>
              </div>

              <div className="text-xs font-mono text-neutral-500 mb-3">
                {skill.category}
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {skill.description}
              </p>

              {skill.associatedProjects && skill.associatedProjects.length > 0 && (
                <div className="pt-3 border-t border-white/5 text-xs font-mono text-neutral-400 flex flex-wrap items-center gap-1.5">
                  <span className="text-neutral-500">Applied in:</span>
                  {skill.associatedProjects.map((p, idx) => (
                    <React.Fragment key={p}>
                      <span className="text-neutral-300">{p}</span>
                      {idx < skill.associatedProjects!.length - 1 && (
                        <span className="text-neutral-600">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Skill Highlight Footer Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-neutral-950 via-neutral-900/80 to-neutral-950 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
            <p className="text-sm text-neutral-300">
              <strong className="text-white">Active Focus:</strong> Advancing algorithmic competency across C++ Standard Template Library, PyTorch deep learning modules, and GPU-driven WebGL shaders.
            </p>
          </div>
          <div className="text-xs font-mono text-cyan-400/80 whitespace-nowrap">
            350+ DSA Problems Solved
          </div>
        </div>
      </div>
    </section>
  );
};
