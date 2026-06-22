import React from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";

interface PricingSectionProps {
  onSelectPlan: (planName: string, details: string) => void;
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const plans = [
    {
      id: "starter",
      name: "Starter",
      headerBg: "bg-[#8cb8a3] text-black",
      hoverRing: "hover:border-[#8cb8a3]/40 hover:shadow-[0_0_20px_rgba(140,184,163,0.15)]",
      price: "1999",
      features: [
        "500 chats / month",
        "Basic analytics",
        "Standard chatbot UI"
      ],
      desc: "Perfect entry for emerging workflows and standard customer support FAQs."
    },
    {
      id: "professional",
      name: "Professional",
      headerBg: "bg-[#60a5fa] text-black",
      hoverRing: "hover:border-[#60a5fa]/40 hover:shadow-[0_0_20px_rgba(96,165,250,0.15)]",
      price: "2799",
      features: [
        "2,000 chats / month",
        "Advanced analytics",
        "Custom branding + styling"
      ],
      desc: "Our most popular offering. Engineered for scaling brands with custom visual style."
    },
    {
      id: "business",
      name: "Business",
      headerBg: "bg-[#c084fc] text-black",
      hoverRing: "hover:border-[#c084fc]/40 hover:shadow-[0_0_20px_rgba(192,132,252,0.15)]",
      price: "4799",
      features: [
        "4000+ chats/month",
        "Priority 24/7 support",
        "Custom AI voice & tone"
      ],
      desc: "Comprehensive integration suite optimized for custom-trained models and heavy operations."
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300">
      
      {/* Header text exactly mapping requested details */}
      <div className="text-center max-w-2xl mx-auto mb-12 select-none space-y-2">
        <span className="text-[10px] text-cyan-400 font-mono tracking-widest font-bold bg-cyan-950/20 border border-cyan-400/20 px-3.5 py-1.5 rounded-full uppercase">
          Pricing
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
          Simple, Transparent Subscription Plans
        </h1>
        <p className="text-xs text-neutral-400 leading-relaxed font-sans mt-2">
          Activate instant API keys or schedule dynamic pipelines mapped entirely onto PKR subscription structures.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {plans.map((pl) => (
          <div 
            key={pl.id}
            className={`flex flex-col rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl overflow-hidden transition-all duration-300 ${pl.hoverRing}`}
          >
            {/* Header row with solid custom background color from screenshot */}
            <div className={`py-4 text-center font-bold tracking-wider text-sm ${pl.headerBg} uppercase select-none`}>
              {pl.name}
            </div>

            {/* Price section */}
            <div className="p-6 text-center border-b border-white/5 bg-slate-950/40 select-none">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-xs font-bold text-cyan-400 font-mono mr-0.5">Rs</span>
                <span className="text-4xl sm:text-5xl font-black text-cyan-400 tracking-tight font-sans">
                  {pl.price}
                </span>
                <span className="text-xs font-semibold text-neutral-400 font-mono ml-1 flex items-center">
                  PKR/
                  <span className="text-neutral-300 font-bold">
                    month
                  </span>
                </span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2.5 leading-relaxed italic max-w-[200px] mx-auto">
                {pl.desc}
              </p>
            </div>

            {/* Features Row checklist styled clearly inside border containers */}
            <div className="p-6 space-y-4 bg-black/20 flex-grow font-sans">
              <span className="text-[9px] uppercase tracking-widest font-mono text-neutral-500 font-semibold block select-none">
                Core Features Included:
              </span>
              <ul className="space-y-3.5 mt-2">
                {pl.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs text-neutral-300">
                    <div className="p-1 rounded bg-neutral-900 border border-white/10 text-cyan-400">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span className="font-semibold tracking-wide text-gray-200">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        ))}
      </div>

    </div>
  );
}
