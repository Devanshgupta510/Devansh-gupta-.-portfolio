import React, { useState } from 'react';
import { ExternalLink, Award, Calendar, CheckCircle2, FileCheck, Info } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../../data/portfolioData';
import { Certification } from '../../types/portfolio';

export const CertificationsSection: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="relative py-28 px-6 sm:px-8 border-t border-white/5 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>05. Verified Credentials</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display mb-3">
              Certifications
            </h2>
            <p className="text-base text-neutral-400 max-w-xl">
              Professional specializations and coursework verifying competencies in Machine Learning, DSA, and Web Engineering.
            </p>
          </div>

          <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>{CERTIFICATIONS_DATA.length} Verified Credentials Listed</span>
          </div>
        </div>

        {/* Developer Edit Transparency Note */}
        <div className="mb-10 p-4 rounded-xl bg-neutral-900/60 border border-cyan-500/20 text-xs font-mono text-neutral-300 flex items-start gap-3 backdrop-blur-sm">
          <Info className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
          <div className="leading-relaxed">
            <span className="text-cyan-300 font-semibold">Editable Certificate Links:</span> All &ldquo;View Certificate&rdquo; buttons are active clickable anchors opening directly in a new browser tab. To update with your live credentials, simply edit the <code className="text-cyan-400 bg-black/40 px-1 py-0.5 rounded">certificateUrl</code> fields in <code className="text-cyan-400 bg-black/40 px-1 py-0.5 rounded">src/data/portfolioData.ts</code>.
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert) => {
            const isIeee = cert.id === 'cert-ieee';
            return (
              <div
                key={cert.id}
                className={`p-6 rounded-2xl bg-neutral-900/40 border transition-all backdrop-blur-sm flex flex-col justify-between group hover:-translate-y-1 relative ${
                  isIeee
                    ? 'border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.18)] bg-gradient-to-b from-cyan-950/20 to-neutral-900/50'
                    : 'border-white/10 hover:border-cyan-500/40'
                }`}
              >
                <div>
                  {/* Unboxed Metadata: Issuer and Year */}
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                    <span className="text-cyan-400 font-semibold">{cert.issuer}</span>
                    <span className="flex items-center gap-1 text-neutral-500">
                      <Calendar className="w-3 h-3" />
                      <span>{cert.issueDate}</span>
                    </span>
                  </div>

                  {/* Certificate Title */}
                  <h3 className="text-lg font-bold text-white font-display mb-3 group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-neutral-300 leading-relaxed mb-5">
                    {cert.description}
                  </p>

                  {/* Topics Covered */}
                  <div className="mb-6 pt-3 border-t border-white/5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-neutral-400">
                    <span className="text-neutral-500">Topics:</span>
                    {cert.topics.map((topic, tIdx) => (
                      <React.Fragment key={topic}>
                        <span className="text-neutral-300">{topic}</span>
                        {tIdx < cert.topics.length - 1 && (
                          <span className="text-neutral-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Action Button: Real clickable link opening in new tab */}
                <div className="pt-4 border-t border-white/10">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 group/btn ${
                      isIeee
                        ? 'text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400/50 shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_30px_rgba(6,182,212,0.55)]'
                        : 'text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    }`}
                  >
                    <FileCheck className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
