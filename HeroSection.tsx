import React, { useRef, useState } from 'react';
import { ArrowDown, Sparkles, FolderGit2, Terminal, Camera, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onContactClick,
}) => {
  // Support local custom photo upload with localStorage persistence
  const [photoSrc, setPhotoSrc] = useState<string>(() => {
    return localStorage.getItem('devansh_custom_photo') || PERSONAL_INFO.profilePhotoUrl;
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setPhotoSrc(result);
          try {
            localStorage.setItem('devansh_custom_photo', result);
          } catch {
            // ignore storage quota error
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetPhoto = () => {
    localStorage.removeItem('devansh_custom_photo');
    setPhotoSrc(PERSONAL_INFO.profilePhotoUrl);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center pt-28 pb-20 px-6 sm:px-8 overflow-hidden"
    >
      {/* Hidden file input for Devansh's direct photo upload/swap */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/25 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.2)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>Interactive 3D Portfolio</span>
          <span className="text-neutral-500">·</span>
          <span className="text-neutral-300">Open for Opportunities</span>
        </div>

        {/* DEDICATED PERMANENT TOP VISUAL STAGE FOR PROFILE PHOTO */}
        <div className="relative mb-8 flex flex-col items-center">
          {/* Atmospheric Blue & Purple Glow Field behind the photo */}
          <div className="absolute inset-0 -m-8 rounded-full bg-gradient-to-tr from-purple-600/35 via-cyan-500/30 to-blue-600/30 blur-3xl opacity-85 pointer-events-none animate-pulse" />
          <div className="absolute inset-4 rounded-full bg-cyan-400/20 blur-2xl opacity-70 pointer-events-none" />

          {/* Profile Photo Display Frame with generous negative space */}
          <div className="relative w-56 sm:w-64 md:w-72 h-64 sm:h-76 md:h-84 flex items-end justify-center group">
            {/* Cutout Profile Image */}
            <img
              src={photoSrc}
              alt="𝑫𝒆𝒗𝒂𝒏𝒔𝒉 𝑮𝒖𝒑𝒕𝒂 - Profile Portrait"
              onError={(e) => {
                if (e.currentTarget.src !== PERSONAL_INFO.profilePhotoFallbackUrl) {
                  e.currentTarget.src = PERSONAL_INFO.profilePhotoFallbackUrl;
                }
              }}
              className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] drop-shadow-[0_0_30px_rgba(6,182,212,0.35)] filter contrast-105 select-none transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Seamless Dark Bottom Dissolve */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050608] via-[#050608]/75 to-transparent pointer-events-none z-10" />

            {/* Subtle Hover Action: Swap / Upload photo */}
            <div className="absolute bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-md border border-cyan-500/30 shadow-2xl">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[11px] font-mono text-cyan-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                title="Upload or change profile photo"
              >
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>Swap Photo</span>
              </button>
              {localStorage.getItem('devansh_custom_photo') && (
                <button
                  type="button"
                  onClick={handleResetPhoto}
                  className="text-[11px] font-mono text-neutral-400 hover:text-red-400 ml-1 cursor-pointer"
                  title="Reset to default"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 1. EXACT UNICODE-STYLED NAME TYPOGRAPHY: 𝑫𝒆𝒗𝒂𝒏𝒔𝒉 𝑮𝒖𝒑𝒕𝒂 */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white mb-4 drop-shadow-[0_0_35px_rgba(6,182,212,0.4)] select-none">
          {PERSONAL_INFO.name}
        </h1>

        {/* 2. Role */}
        <div className="text-lg sm:text-xl md:text-2xl font-semibold text-cyan-300/95 tracking-wide mb-4 font-mono">
          {PERSONAL_INFO.role}
        </div>

        {/* 3. Specialization Line */}
        <div className="inline-block px-5 py-2 mb-6 rounded-xl bg-neutral-900/60 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_25px_rgba(6,182,212,0.15)]">
          <span className="text-sm sm:text-base font-bold font-mono tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-300">
            {PERSONAL_INFO.specializationLine}
          </span>
        </div>

        {/* 4. Short Professional Introduction */}
        <p className="text-base sm:text-lg md:text-xl font-light text-neutral-300 leading-relaxed mb-8 max-w-2xl text-balance">
          {PERSONAL_INFO.bio}
        </p>

        {/* 5. View Projects & Contact Me Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12">
          <button
            type="button"
            onClick={onExploreProjects}
            className="px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 rounded-xl hover:from-cyan-500 hover:to-indigo-500 transition-all shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
          >
            <FolderGit2 className="w-4 h-4" />
            <span>View Projects</span>
          </button>

          <button
            type="button"
            onClick={onContactClick}
            className="px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-neutral-200 bg-neutral-900/80 hover:text-white hover:bg-neutral-800/90 rounded-xl border border-white/15 hover:border-cyan-500/50 backdrop-blur-md transition-all shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Contact Me</span>
          </button>
        </div>

        {/* Specialization Snapshot Footer */}
        <div className="text-xs font-mono text-neutral-400 tracking-wider flex flex-wrap items-center justify-center gap-2 pt-4 border-t border-white/10 w-full max-w-xl">
          <span className="text-cyan-400 font-semibold">ENGINEERING</span>
          <span className="text-neutral-600">/</span>
          <span>DSA in C++ & Python</span>
          <span className="text-neutral-600">·</span>
          <span>Applied AI/ML & GenAI</span>
          <span className="text-neutral-600">·</span>
          <span>Real-Time 3D WebGL</span>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="mt-14 flex flex-col items-center gap-1.5 text-neutral-400 hover:text-cyan-400 transition-colors group"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-cyan-400" />
      </a>
    </section>
  );
};
