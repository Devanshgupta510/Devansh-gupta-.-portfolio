import React, { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, FolderGit2, Sparkles, Code2 } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { Project } from '../../types/portfolio';
import { ProjectDetailModal } from '../modals/ProjectDetailModal';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 px-6 sm:px-8 border-t border-white/5 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>04. Featured Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display mb-3">
              Projects
            </h2>
            <p className="text-base text-neutral-400 max-w-xl">
              Practical implementations spanning algorithmic optimization, intelligent machine learning systems, and interactive 3D WebGL experiences.
            </p>
          </div>

          <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>4 Showcase Items · Ready for Review</span>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <div
              key={project.id}
              className="p-8 rounded-2xl bg-neutral-900/40 border border-white/10 hover:border-cyan-500/40 transition-all backdrop-blur-sm flex flex-col justify-between group hover:-translate-y-1 relative"
            >
              <div>
                {/* Unboxed Metadata Line (No Pill Enclosures) */}
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="text-neutral-600">·</span>
                    <span className="text-neutral-400">{project.status}</span>
                  </div>
                  <span className="text-neutral-600">0{idx + 1}</span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-2 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs font-mono text-cyan-300/80 mb-4">
                  {project.subtitle}
                </p>

                {/* Short Description */}
                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Technology Tags (Unboxed with typographic separators) */}
                <div className="mb-8 pt-4 border-t border-white/5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-neutral-400">
                  <span className="text-neutral-500">Stack:</span>
                  {project.technologies.map((tech, tIdx) => (
                    <React.Fragment key={tech}>
                      <span className="text-neutral-300">{tech}</span>
                      {tIdx < project.technologies.length - 1 && (
                        <span className="text-neutral-600">/</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Action Buttons: View Project & GitHub */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-cyan-600/30 hover:bg-cyan-600/50 rounded-xl border border-cyan-500/40 transition-all flex items-center gap-1.5 cursor-pointer hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-mono"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
