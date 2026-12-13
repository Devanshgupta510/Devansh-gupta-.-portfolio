import React, { useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { Project } from '../../types/portfolio';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#090b10] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Unboxed Category & Status */}
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-3">
          <span>{project.category}</span>
          <span aria-hidden="true" className="text-neutral-600">·</span>
          <span className="text-neutral-400">{project.status}</span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-2xl sm:text-3xl font-bold text-white font-display mb-2 pr-8">
          {project.title}
        </h3>
        <p className="text-sm font-medium text-cyan-300/80 mb-6 font-mono">
          {project.subtitle}
        </p>

        {/* Narrative Description */}
        <div className="p-4 rounded-xl bg-neutral-900/60 border border-white/5 mb-6 text-sm sm:text-base text-neutral-300 leading-relaxed">
          {project.longDescription}
        </div>

        {/* Architecture Highlights */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>Architecture & Algorithmic Highlights</span>
          </h4>
          <div className="space-y-2">
            {project.architectureHighlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm text-neutral-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>Key Capabilities</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.keyFeatures.map((feat, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-neutral-900/40 border border-white/5 text-xs text-neutral-300">
                • {feat}
              </div>
            ))}
          </div>
        </div>

        {/* Technologies - Unboxed text with separators */}
        <div className="pt-4 border-t border-white/10 mb-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-neutral-400">
          <span className="text-neutral-500">Technologies:</span>
          {project.technologies.map((t, idx) => (
            <React.Fragment key={t}>
              <span className="text-cyan-300">{t}</span>
              {idx < project.technologies.length - 1 && (
                <span className="text-neutral-600">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-neutral-800 hover:bg-neutral-700 transition-colors flex items-center gap-2 border border-white/10"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 border border-white/10 transition-colors"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
