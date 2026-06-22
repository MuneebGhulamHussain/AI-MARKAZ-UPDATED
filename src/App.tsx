import React, { useState, useMemo, useEffect } from "react";
import {
  Sparkles,
  Zap,
  Globe,
  Star,
  Users,
  Terminal,
  Activity,
  ArrowRight,
  ShieldCheck,
  Cpu,
  MessageSquare,
  HelpCircle,
  Clock,
  Heart,
  Layers,
  ChevronRight,
  FileText
} from "lucide-react";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
import BotPreviewCard from "./components/BotPreviewCard";
import Footer from "./components/Footer";
import ServiceDetail from "./components/ServiceDetail";
import BotDetail from "./components/BotDetail";
import DocsPage from "./components/DocsPage";
import RequestAgentForm from "./components/RequestAgentForm";
import ContactPage from "./components/ContactPage";
import Toast from "./components/Toast";
import AuthPage from "./components/AuthPage";
import AdminPortal from "./components/AdminPortal";
import CheckoutWizard from "./components/CheckoutWizard";
import MyRequestsPage from "./components/MyRequestsPage";
import PricingSection from "./components/PricingSection";

// Data & Types
import { SERVICE_CATEGORIES, BOT_PACKAGES } from "./data";
import { ServiceCategory, BotPackage } from "./types";

// Bi-directional routing helper mapped to window location pathname
const parseRouteFromUrl = () => {
  const path = window.location.pathname;
  const parts = path.split("/").filter(Boolean);
  
  let page = "home";
  let serviceId = "";
  let botId = "";
  
  if (parts.length > 0) {
    const primary = parts[0];
    if (primary === "services") page = "services";
    else if (primary === "pricing") page = "pricing";
    else if (primary === "docs") page = "docs";
    else if (primary === "contact") page = "contact";
    else if (primary === "my-requests" || primary === "myrequests") page = "my-requests";
    else if (primary === "request-form") page = "request-form";
    else if (primary === "login") page = "login";
    else if (primary === "admin") page = "admin";
    else if (primary === "service-detail") {
      page = "service-detail";
      serviceId = parts[1] || "";
    } else if (primary === "bot-detail") {
      page = "bot-detail";
      botId = parts[1] || "";
    }
  }
  return { page, serviceId, botId };
};

export default function App() {
  // Current user authentication state
  const [currentUser, setCurrentUser] = useState<{ email: string; role: "user" | "admin" } | null>(() => {
    const raw = localStorage.getItem("aimarkaz_current_user");
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Navigation state initialized dynamically from URL pathname route
  const initialRoute = parseRouteFromUrl();
  const [currentPage, setCurrentPage] = useState<string>(initialRoute.page);
  
  // Filtering & Selection State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialRoute.serviceId);
  const [selectedBotId, setSelectedBotId] = useState<string>(initialRoute.botId);
  
  // Synchronize state updates to the browser address bar URL
  useEffect(() => {
    let targetPath = "/";
    if (currentPage === "services") targetPath = "/services";
    else if (currentPage === "pricing") targetPath = "/pricing";
    else if (currentPage === "docs") targetPath = "/docs";
    else if (currentPage === "contact") targetPath = "/contact";
    else if (currentPage === "my-requests") targetPath = "/my-requests";
    else if (currentPage === "request-form") targetPath = "/request-form";
    else if (currentPage === "login") targetPath = "/login";
    else if (currentPage === "admin") targetPath = "/admin";
    else if (currentPage === "service-detail" && selectedServiceId) {
      targetPath = `/service-detail/${selectedServiceId}`;
    } else if (currentPage === "bot-detail" && selectedBotId) {
      targetPath = `/bot-detail/${selectedBotId}`;
    }
    
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, "", targetPath);
    }
  }, [currentPage, selectedServiceId, selectedBotId]);

  // Sync back browser Back / Forward events into layout state
  useEffect(() => {
    const handlePopState = () => {
      const { page, serviceId, botId } = parseRouteFromUrl();
      setCurrentPage(page);
      setSelectedServiceId(serviceId);
      setSelectedBotId(botId);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);
  
  // Custom prefilled parameters for briefing form
  const [prefilledBotName, setPrefilledBotName] = useState("");
  const [checkoutBot, setCheckoutBot] = useState<BotPackage | null>(null);

  // Toast State
  const [toastVisible, setToastVisible] = useState(false);
  const [toastTitle, setToastTitle] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // Filtered categories and packages listed on homepage dynamically based on query
  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return SERVICE_CATEGORIES;
    const query = searchQuery.toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(query) ||
        cat.description.toLowerCase().includes(query) ||
        cat.features.some((f) => f.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const filteredBots = useMemo(() => {
    if (!searchQuery.trim()) return BOT_PACKAGES;
    const query = searchQuery.toLowerCase();
    return BOT_PACKAGES.filter(
      (bot) =>
        bot.name.toLowerCase().includes(query) ||
        bot.description.toLowerCase().includes(query) ||
        bot.badge.toLowerCase().includes(query) ||
        bot.features.some((f) => f.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  // Toast launcher helper
  const triggerToast = (title: string, msg: string) => {
    setToastTitle(title);
    setToastMessage(msg);
    setToastVisible(true);
  };

  // Auth Callbacks
  const handleAuthSuccess = (user: { email: string; role: "user" | "admin" }) => {
    setCurrentUser(user);
    localStorage.setItem("aimarkaz_current_user", JSON.stringify(user));
    
    triggerToast(
      user.role === "admin" ? "Admin Access Granted" : "Session Initialized",
      user.role === "admin" 
        ? "Unlocked full operational desk terminal. Navigating to requests." 
        : `Successfully locked into secure workspace context for: ${user.email}`
    );

    // Navigate to home for user, or admin workspace for admin
    if (user.role === "admin") {
      setCurrentPage("admin");
    } else {
      setCurrentPage("home");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("aimarkaz_current_user");
    triggerToast("Workspace Terminated", "Your session token was wiped successfully.");
    setCurrentPage("home");
  };

  // On-click Handlers for page navigation
  const handleServiceClick = (compId: string) => {
    setSelectedServiceId(compId);
    setCurrentPage("service-detail");
    setSelectedBotId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBotClick = (botId: string) => {
    setSelectedBotId(botId);
    setCurrentPage("bot-detail");
    setSelectedServiceId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRequestCustomAgent = () => {
    setPrefilledBotName("");
    setCurrentPage("request-form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRequestSpecificBot = (botName: string) => {
    setPrefilledBotName(botName);
    setCurrentPage("request-form");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Submit Callback Triggers — Persists requests into Storage for immediate Admin review
  const handleServiceFormSubmit = (formData: any) => {
    const selectedCategoryName =
      SERVICE_CATEGORIES.find((c) => c.id === formData.category)?.name || formData.category || "AI";

    const savedRaw = localStorage.getItem("aimarkaz_requests");
    const activeList = savedRaw ? JSON.parse(savedRaw) : [];

    const newReq = {
      id: "req_" + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleString(),
      fullName: formData.fullName,
      email: formData.email,
      companyName: formData.businessName || "",
      category: selectedCategoryName,
      platform: formData.platform,
      type: "industry-inquiry" as const,
      description: formData.requirements || formData.notes || "Requested standard templates blueprint.",
      plan: formData.plan,
      status: "Pending" as const,
      adminNotes: ""
    };

    activeList.unshift(newReq);
    localStorage.setItem("aimarkaz_requests", JSON.stringify(activeList));

    triggerToast(
      "Industry Inquiry Received",
      `Thank you ${formData.fullName}! Your custom requirements for a ${selectedCategoryName} Bot on ${formData.platform} (${formData.plan} plan) have been successfully queued. Our specialists will contact you at ${formData.email}.`
    );
    setCurrentPage("home");
  };

  const handleCustomAgentFormSubmit = (formData: any) => {
    const savedRaw = localStorage.getItem("aimarkaz_requests");
    const activeList = savedRaw ? JSON.parse(savedRaw) : [];

    const newReq = {
      id: "req_" + Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleString(),
      fullName: formData.fullName,
      email: formData.email,
      companyName: formData.companyName || "",
      category: formData.industry,
      platform: formData.platform,
      type: "custom-agent" as const,
      description: formData.description,
      requirements: formData.requirements,
      status: "Pending" as const,
      adminNotes: ""
    };

    activeList.unshift(newReq);
    localStorage.setItem("aimarkaz_requests", JSON.stringify(activeList));

    triggerToast(
      "Dossier Logged Successfully",
      `Excellent, ${formData.fullName}! Your briefing specs for the ${formData.industry} agent mapped over ${formData.platform} has been compiled. Our engineering team is reviewing the configuration.`
    );
    setCurrentPage("home");
  };

  const handleContactFormSubmit = (formData: any) => {
    triggerToast(
      "Message Dispatched",
      `Dear ${formData.name}, your email regarding "${formData.subject || "General Inquiry"}" has been delivered to support.aimarkaz@gmail.com. We will response shortly.`
    );
    setCurrentPage("home");
  };

  const handleNewsletterSubmit = (email: string) => {
    triggerToast(
      "Subscription Verified",
      `Success! ${email} was added to our distribution index. You will receive prompt release notifications.`
    );
  };

  // Search Submit fallback
  const handleSearchPresetSubmit = (queryValue: string) => {
    setSearchQuery(queryValue);
    triggerToast("Filtering Catalog", `Searching results for query: "${queryValue}"`);
  };

  // Active views matching current state
  const activeService = SERVICE_CATEGORIES.find((c) => c.id === selectedServiceId);
  const activeBot = BOT_PACKAGES.find((b) => b.id === selectedBotId);

  return (
    <div className="bg-[#020308] text-white min-h-screen font-sans flex flex-col justify-between selection:bg-cyan-500/30 selection:text-white relative overflow-x-hidden">
      
      {/* Immersive Ambient Glow Orbs */}
      <div className="absolute top-[12%] left-[10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none select-none z-0" />
      <div className="absolute bottom-[22%] right-[15%] w-[600px] h-[600px] bg-blue-700/5 rounded-full blur-[160px] pointer-events-none select-none z-0" />
      <div className="absolute top-[55%] left-[45%] w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none select-none z-0" />

      {/* Top Header Navigation bar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={(page) => {
          setCurrentPage(page);
          // Reinstate defaults when jumping between menus
          if (page !== "service-detail") setSelectedServiceId("");
          if (page !== "bot-detail") setSelectedBotId("");
        }}
        onRequestClick={handleRequestCustomAgent}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Pages Router Switch rendering */}
      <main className="flex-grow">
        
        {/* HOMEPAGE VIEW */}
        {currentPage === "home" && (
          <div className="space-y-20 pb-20 animate-in fade-in duration-300">
            
            {/* 1. Hero billboard with search coordinates */}
            <Hero
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onExploreClick={() => {
                const element = document.getElementById("featured-bots-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  setCurrentPage("pricing");
                }
              }}
              onBrowseCategoriesClick={() => {
                const element = document.getElementById("services-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                } else {
                  setCurrentPage("services");
                }
              }}
              onSearchSubmitPreset={handleSearchPresetSubmit}
            />

            {/* 2. Grid Benefits: Why Choose AIMarkaz Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-12 select-none">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                  OUR CAPABILITY PARADIGM
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Why Businesses Partner with AIMarkaz
                </h2>
                <p className="text-xs text-neutral-400">
                  We specialize in production-tested logic layers that ensure high engagement, bulletproof security, and fast execution.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
                {/* Automation */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/15 text-cyan-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-cyan-400 transition-colors">
                    <Cpu size={18} className="animate-spin duration-10000" />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">AI Automation</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Offload repetitive reservations, FAQs, and product sizing queries completely. Maintain active schedules without manual intervention.
                  </p>
                </div>

                {/* Integration */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/15 text-purple-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-[#a855f7] transition-colors">
                    <Zap size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">Easy Integration</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Plugs seamlessly into Website bubbles, WhatsApp lines, FB pages, or Instagram story tags. Zero complex installations or proxy databases required.
                  </p>
                </div>

                {/* Growth */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/15 text-emerald-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-emerald-400 transition-colors">
                    <Users size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">Business Growth</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Double pipeline capture volume by answering warm buyer inquiries within 3 seconds. Pre-qualify budgets before booking physical advisor slots.
                  </p>
                </div>

                {/* Custom Solutions */}
                <div className="p-6 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all duration-300 relative group">
                  <div className="p-3.5 rounded-xl bg-pink-950/30 border border-pink-500/15 text-pink-400 w-11 h-11 flex items-center justify-center mb-5 group-hover:border-pink-400 transition-colors">
                    <Globe size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">Custom Solutions</h3>
                  <p className="text-[11px] text-neutral-400 mt-2.5 leading-relaxed">
                    Our team adjusts triggers, connects internal inventory tables, and locks conversational safety boundaries so you go live with total peace of mind.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Featured Services Section */}
            <section id="services-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-12 select-none">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#a855f7]">
                  EXPLORE BLUEPRINTS
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Featured Services by Industry Focus
                </h2>
                <p className="text-xs text-neutral-400">
                  Choose the category that maps to your corporate business context.
                </p>
              </div>

              {filteredServices.length === 0 ? (
                <div className="p-12 rounded-2xl border border-dashed border-neutral-900 text-center text-xs text-neutral-500 font-mono select-none">
                  No industries matched your search parameters. Try searching for "Food", "Store", or "Real Estate".
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                  {filteredServices.map((cat, index) => (
                    <ServiceCard
                      key={cat.id}
                      category={cat}
                      index={index}
                      onClick={() => handleServiceClick(cat.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 4. Pricing & Packages Preview (Featured Bots) */}
            <section id="featured-bots-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-12 select-none">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                  READY-TO-USE BUNDLES
                </span>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">
                  Pricing &amp; Packages Preview
                </h2>
                <p className="text-xs text-neutral-400">
                  Fully compiled, safety-tested solutions ready for integration. Click deploy to read spec details.
                </p>
              </div>

              {filteredBots.length === 0 ? (
                <div className="p-12 rounded-2xl border border-dashed border-neutral-900 text-center text-xs text-neutral-500 font-mono select-none">
                  No ready-made bots matched your criteria.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                  {filteredBots.map((bot, index) => (
                    <BotPreviewCard
                      key={bot.id}
                      bot={bot}
                      index={index}
                      onViewDetails={() => handleBotClick(bot.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 6. General call to action section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl bg-gradient-to-r from-cyan-950/20 via-neutral-950 to-indigo-950/20 border border-neutral-800 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-1 bg-gradient-to-l from-cyan-400 to-transparent" />
                
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Take Your Onboarding Operations Auto-pilot
                </h2>
                
                <p className="text-xs text-neutral-400 max-w-lg mx-auto leading-relaxed font-sans">
                  Connect Turn-key templates instantly or build a secured agent tailored for your social tags.
                </p>

                <div className="flex justify-center items-center gap-4 pt-2">
                  <button
                    onClick={() => setCurrentPage("services")}
                    className="px-6 py-3 rounded-full hover:bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono font-bold tracking-widest uppercase transition-all"
                  >
                    View Industries
                  </button>
                  <button
                    onClick={handleRequestCustomAgent}
                    className="px-6 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-mono font-bold tracking-widest uppercase transition-all shadow-md"
                  >
                    Request an AI Agent
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* SERVICES CATEGORIES LIST PAGE */}
        {currentPage === "services" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-200">
            <div className="text-center max-w-2xl mx-auto space-y-2 mb-12 select-none">
              <span className="text-[10px] text-cyan-400 font-mono tracking-widest font-bold bg-cyan-950/20 border border-cyan-400/20 px-3.5 py-1.5 rounded-full uppercase">
                Taxonomy Frameworks
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3">
                Industry Capabilities Catalog
              </h1>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Connect turnkey models tailored to offload specific peak hour call volumes and increase bookings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
              {SERVICE_CATEGORIES.map((cat, index) => (
                <ServiceCard
                  key={cat.id}
                  category={cat}
                  index={index}
                  onClick={() => handleServiceClick(cat.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* PRICING & BOT PACKAGES VIEW */}
        {currentPage === "pricing" && (
          <PricingSection
            onSelectPlan={(planName) => {
              handleRequestSpecificBot(`${planName} Subscription Plan`);
            }}
          />
        )}

        {/* DYNAMIC SERVICE DETAIL PAGE */}
        {currentPage === "service-detail" && activeService && (
          <ServiceDetail
            category={activeService}
            allCategories={SERVICE_CATEGORIES}
            onBack={() => {
              setCurrentPage("services");
              setSelectedServiceId("");
            }}
            onSubmitRequest={handleServiceFormSubmit}
          />
        )}

        {/* DYNAMIC BOT DETAIL PAGE */}
        {currentPage === "bot-detail" && activeBot && (
          <BotDetail
            bot={activeBot}
            onBack={() => {
              setCurrentPage("pricing");
              setSelectedBotId("");
            }}
            onRequestThisBot={handleRequestSpecificBot}
            onBuyNow={(botToBuy) => {
              setCheckoutBot(botToBuy);
              setCurrentPage("checkout");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {/* TECHNICAL DOCUMENTATION PAGE */}
        {currentPage === "docs" && (
          <DocsPage
            onContactClick={() => {
              setCurrentPage("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onRequestClick={handleRequestCustomAgent}
          />
        )}

        {/* SUBMIT CUSTOM AGENT FORM */}
        {currentPage === "request-form" && (
          <RequestAgentForm
            initialBotName={prefilledBotName}
            onSubmit={handleCustomAgentFormSubmit}
          />
        )}

        {/* CHECKOUT WIZARD FLOW */}
        {currentPage === "checkout" && checkoutBot && (
          <CheckoutWizard
            bot={checkoutBot}
            currentUser={currentUser}
            onBack={() => {
              setCurrentPage("bot-detail");
            }}
            triggerToast={triggerToast}
            onCompleteOrder={() => {
              setCurrentPage("pricing");
              setCheckoutBot(null);
              setSelectedBotId("");
            }}
          />
        )}

        {/* CONTACT GENERAL INQUIRIES PAGE */}
        {currentPage === "contact" && (
          <ContactPage onSubmitInquiry={handleContactFormSubmit} />
        )}

        {/* MY REQUESTS STATUS & ADMIN RESPONSE PAGE */}
        {currentPage === "my-requests" && (
          <MyRequestsPage
            currentUser={currentUser}
            setCurrentPage={setCurrentPage}
            onNavigateToRequest={handleRequestCustomAgent}
            triggerToast={triggerToast}
          />
        )}

        {/* LOGIN / ENROLLMENT AUTH PAGE */}
        {currentPage === "login" && (
          <AuthPage onAuthSuccess={handleAuthSuccess} />
        )}

        {/* SECURE ADMIN DESK CONTROLS */}
        {currentPage === "admin" && (
          <AdminPortal />
        )}

      </main>

      {/* Global consistent navigation footer */}
      <Footer
        setCurrentPage={(page) => {
          setCurrentPage(page);
          // Reinstate defaults
          if (page !== "service-detail") setSelectedServiceId("");
          if (page !== "bot-detail") setSelectedBotId("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onSubscribe={handleNewsletterSubmit}
      />

      {/* On Screen Floating Success Confirmation Notification Toast */}
      <Toast
        visible={toastVisible}
        title={toastTitle}
        message={toastMessage}
        onClose={() => setToastVisible(false)}
      />

    </div>
  );
}
