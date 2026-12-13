import React from 'react';
import { BrainCircuit, Globe, Terminal, Binary, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 px-6 sm:px-8 border-t border-white/5 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14 text-center sm:text-left">
          <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 flex items-center justify-center sm:justify-start gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>01. Background & Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display mb-4">
            About Me
          </h2>
          <p className="text-base text-neutral-400 max-w-2xl">
            Engineering at the confluence of algorithmic precision, artificial intelligence, and high-performance interactive interfaces.
          </p>
        </div>

        {/* Mandatory Exact Specialization Line */}
        <div className="mb-12 p-5 sm:p-6 rounded-2xl bg-neutral-900/60 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(6,182,212,0.1)] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>Core Specialization</span>
          </div>
          <div className="text-base sm:text-lg md:text-xl font-bold font-mono tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300 text-center md:text-right">
            {PERSONAL_INFO.specializationLine}
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Bio & Core Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-2xl bg-neutral-900/40 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-4 font-display flex items-center gap-2.5">
                <span>Computational Vision & Engineering</span>
              </h3>
              <p className="text-base text-neutral-300 leading-relaxed mb-4">
                {PERSONAL_INFO.bio}
              </p>
              <p className="text-base text-neutral-400 leading-relaxed mb-6">
                {PERSONAL_INFO.extendedBio}
              </p>

              {/* Key Competency Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10 text-sm text-neutral-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>C++ & Python Proficiency</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Algorithmic Optimization (DSA)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Modern Web Architecture</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Applied Machine & Generative AI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Focus Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-cyan-500/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">AI/ML & Generative Intelligence</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Constructing predictive pipelines, testing transformer reasoning architectures, and orchestrating generative agent workflows in Python.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-blue-500/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                  <Binary className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">DSA & Algorithmic Rigor</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Analyzing time and space complexities, implementing graphs, dynamic programming, and custom data structures primarily in C++.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-indigo-500/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">Interactive Web & Creative Visuals</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Architecting real-time WebGL canvas graphics, high-performance web applications, and responsive user experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
