import React, { useState } from "react";
import { MessageSquareCode, Mail, ArrowRight, Heart, Sparkles, Send } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  onSubscribe: (email: string) => void;
}

export default function Footer({ setCurrentPage, onSubscribe }: FooterProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      onSubscribe(email.trim());
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-[#020308]/80 border-t border-white/5 pt-16 pb-8 overflow-hidden backdrop-blur-md">
      {/* Decorative background grid element */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-x-12">
          
          {/* Brand/About Col (6 columns) */}
          <div className="md:col-span-6 flex flex-col space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center p-2 rounded-lg bg-cyan-500/10 border border-cyan-400/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                <MessageSquareCode size={20} className="text-cyan-400" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight">
                AI<span className="text-cyan-400 font-medium">Markaz</span>
              </span>
            </div>
            
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              We engineer specialized autonomous agents and secure retrieval-augmented pipelines tailored for hospitality, ecommerce, education, and freelancing teams.
            </p>

            <div className="pt-2 text-xs text-neutral-500 font-mono">
              Designed for performance &amp; easy integration.
            </div>
          </div>

          {/* Quick Links Column (3 columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono border-l-2 border-cyan-400 pl-2">
              MARKETPLACE
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <button
                onClick={() => setCurrentPage("home")}
                className="text-neutral-400 hover:text-white text-left transition-colors"
              >
                Launch Dashboard
              </button>
              <button
                onClick={() => setCurrentPage("services")}
                className="text-neutral-400 hover:text-white text-left transition-colors"
              >
                Supported Industries
              </button>
              <button
                onClick={() => setCurrentPage("pricing")}
                className="text-neutral-400 hover:text-white text-left transition-colors"
              >
                Bot Packages
              </button>
              <button
                onClick={() => setCurrentPage("docs")}
                className="text-neutral-400 hover:text-white text-left transition-colors"
              >
                Technical Docs
              </button>
            </div>
          </div>

          {/* Contact Information Column (3 columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase font-mono border-l-2 border-[#a855f7] pl-2">
              SUPPORT HUB
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <button
                onClick={() => setCurrentPage("contact")}
                className="text-neutral-400 hover:text-white text-left transition-colors"
              >
                General Inquiry
              </button>
              <button
                onClick={() => setCurrentPage("docs")}
                className="text-neutral-400 hover:text-white text-left transition-colors"
              >
                Frequently Asked FAQs
              </button>
              <span className="text-neutral-500 text-[11px] block mt-1 leading-normal font-mono select-none">
                WhatsApp: +92 306 6641810<br />
                Email: support.aimarkaz@gmail.com
              </span>
            </div>
          </div>

        </div>

        {/* Legal and Disclaimer bottom border matches precise presentation limits */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-neutral-500 uppercase tracking-[0.15em]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Status: <span className="text-cyan-400 font-bold text-shadow-sm shadow-cyan-400">Operational</span></span>
            <span>Global Agents: <span className="text-white">12,482</span></span>
            <span className="flex items-center"><span className="w-1 h-1 bg-cyan-400 rounded-full mr-2"></span>API v4.2</span>
          </div>
          
          <div className="flex items-center gap-4 text-[9px] text-neutral-500 select-none">
            <span>&copy; {new Date().getFullYear()} AIMarkaz Collective</span>
            <span>•</span>
            <span>Enterprise Prototypes</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
