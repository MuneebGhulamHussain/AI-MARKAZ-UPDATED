import React, { useState } from "react";
import { Search, Sparkles, Terminal, ArrowRight } from "lucide-react";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onExploreClick: () => void;
  onBrowseCategoriesClick: () => void;
  onSearchSubmitPreset: (val: string) => void;
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  onExploreClick,
  onBrowseCategoriesClick,
  onSearchSubmitPreset
}: HeroProps) {
  const [internalSearch, setInternalSearch] = useState(searchQuery);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmitPreset(internalSearch);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalSearch(e.target.value);
    setSearchQuery(e.target.value); // Realtime filtering of components below
  };

  return (
    <div className="relative pt-12 pb-20 md:py-24 overflow-hidden grid-bg">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Top Micro Bracket Badge */}
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[11px] font-mono tracking-widest text-cyan-400 font-bold uppercase uppercase-badge select-none shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              NEXUS COMPONENT PROTOCOL
            </div>

            {/* Main Headlines */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              AI Agent Marketplace – Find the Perfect <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 font-bold">AI Bot</span> for Your Business
            </h1>

            {/* Description Paragraph */}
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Discover, review, and integrate high-performance pre-engineered templates into your 
              custom business flow. Connect standard conversational pipelines, PDF knowledge search, 
              and omnichannel handlers without starting from scratch.
            </p>

            {/* Live Search Input Box */}
            <form onSubmit={handleFormSubmit} className="mt-2 w-full max-w-lg">
              <div className="relative flex items-center p-1.5 bg-white/5 border border-white/10 rounded-2xl focus-within:border-cyan-500/50 backdrop-blur-sm transition-all shadow-2xl">
                <div className="pl-4 text-neutral-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  value={internalSearch}
                  onChange={handleInputChange}
                  placeholder="Find industry bots, features (e.g. Booking, Table, Real Estate)..."
                  className="w-full bg-transparent border-0 ring-0 focus:ring-0 text-white placeholder-neutral-500 text-sm px-3 py-2.5 outline-none selection:bg-cyan-500/30"
                />
                
                {/* Search Catalog Button */}
                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2.5 rounded-xl text-xs font-extrabold tracking-wider whitespace-nowrap transition-all uppercase shadow-lg shadow-cyan-500/20 select-none border-none font-sans"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Action buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="px-6 py-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold text-xs uppercase tracking-wider hover:bg-cyan-500/20 leading-none transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              >
                Explore Hot Bots
                <ArrowRight size={14} />
              </button>
              <button
                onClick={onBrowseCategoriesClick}
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 text-neutral-200 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Browse Focus Areas
              </button>
            </div>

          </div>

          {/* Hero Illustration Widget Right (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[400px] aspect-square rounded-2xl p-1 bg-gradient-to-tr from-cyan-500/20 via-neutral-900 to-purple-500/20 shadow-2xl overflow-hidden group">
              {/* Outer decorative ambient glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 pointer-events-none" />
              
              <div className="relative h-full w-full bg-black rounded-[14px] overflow-hidden flex items-center justify-center">
                <img
                  src="/src/assets/images/chatbot_hero_illustration_1781102758833.png"
                  alt="Aesthetic AI Chatbot Assistant Platform Illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-[12px] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Tech Corner Accents */}
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-cyan-400/60" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-cyan-400/60" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
