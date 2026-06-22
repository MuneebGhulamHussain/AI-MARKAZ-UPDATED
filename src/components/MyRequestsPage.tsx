import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  RefreshCw, 
  MessageSquare, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  CornerDownRight, 
  User, 
  Send, 
  Plus, 
  Search, 
  Info,
  ShieldAlert,
  X
} from "lucide-react";

interface ServiceRequest {
  id: string;
  timestamp: string;
  fullName: string;
  email: string;
  companyName?: string;
  category: string;
  platform: string;
  type: "custom-agent" | "industry-inquiry";
  description: string;
  requirements?: string;
  plan?: string;
  status: "Pending" | "Reviewed" | "Approved" | "Contacted" | "Archived";
  adminNotes?: string;
}

interface MyRequestsPageProps {
  currentUser: { email: string; role: "user" | "admin" } | null;
  setCurrentPage: (page: string) => void;
  onNavigateToRequest: () => void;
  triggerToast: (title: string, message: string) => void;
}

export default function MyRequestsPage({
  currentUser,
  setCurrentPage,
  onNavigateToRequest,
  triggerToast
}: MyRequestsPageProps) {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [guestEmailInput, setGuestEmailInput] = useState("");
  // Used to persist a lookup email for non-logged-in users
  const [activeQueryEmail, setActiveQueryEmail] = useState<string>(() => {
    return currentUser?.email || "";
  });

  // Load requests based on activeQueryEmail
  const loadUserRequests = () => {
    setLoading(true);
    const savedRaw = localStorage.getItem("aimarkaz_requests");
    let allRequests: ServiceRequest[] = [];
    if (savedRaw) {
      try {
        allRequests = JSON.parse(savedRaw);
      } catch (e) {
        allRequests = [];
      }
    }

    // Filter by active query email (case insensitive search)
    const emailToQuery = activeQueryEmail.trim().toLowerCase();
    if (emailToQuery) {
      const userFiltered = allRequests.filter(
        (req) => req.email.trim().toLowerCase() === emailToQuery
      );
      setRequests(userFiltered);
    } else {
      setRequests([]);
    }

    setTimeout(() => {
      setLoading(false);
    }, 700);
  };

  // Keep activeQueryEmail synced with currentUser email if they log in
  useEffect(() => {
    if (currentUser?.email) {
      setActiveQueryEmail(currentUser.email);
    }
  }, [currentUser]);

  // Trigger load on email change
  useEffect(() => {
    loadUserRequests();
  }, [activeQueryEmail]);

  const handleRefresh = () => {
    loadUserRequests();
    triggerToast("Inbox Synchronized", "Successfully loaded the latest updates from AIMarkaz servers.");
  };

  const handleGuestLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = guestEmailInput.trim();
    if (!cleanEmail) {
      triggerToast("Error", "Please provide a valid email address.");
      return;
    }
    setActiveQueryEmail(cleanEmail);
    triggerToast("Inquiry Lookup Active", `Showing submissions linked to: ${cleanEmail}`);
  };

  const handleDeleteRequest = (id: string) => {
    const savedRaw = localStorage.getItem("aimarkaz_requests");
    if (savedRaw) {
      try {
        const allRequests: ServiceRequest[] = JSON.parse(savedRaw);
        const filtered = allRequests.filter((req) => req.id !== id);
        localStorage.setItem("aimarkaz_requests", JSON.stringify(filtered));
        loadUserRequests();
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 animate-in fade-in duration-300 relative z-10 font-sans">
      
      {/* Small marker breadcrumb */}
      <div className="flex items-center gap-1 text-[10px] font-mono tracking-widest text-[#22d3ee] font-bold uppercase select-none">
        <span>MY REQUEST INBOX</span>
      </div>

      {/* Header section with clean back and refresh controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Request Status & Admin Response
          </h1>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed max-w-2xl">
            Track your submitted briefing requests and read administrator feedback directly from the same platform.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center select-none shrink-0">
          <button
            onClick={() => setCurrentPage("home")}
            className="px-4 py-2 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl text-xs font-medium text-neutral-300 transition-all flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="px-4 py-2 border border-white/10 hover:border-cyan-400/30 hover:bg-cyan-950/10 rounded-xl text-xs font-medium text-cyan-400 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Guest Query Input Banner (if not logged in) */}
      {!currentUser && (
        <div className="p-4 rounded-xl border border-yellow-500/15 bg-yellow-500/5 text-xs text-yellow-300/90 leading-relaxed flex flex-col md:flex-row items-start md:items-center justify-between gap-4 select-none">
          <div className="flex items-start gap-2.5">
            <Info size={16} className="text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">Guest Mode Active</span>
              Sign in for a safer session sandbox. Alternatively, type your briefing email below to read admin feedback immediately.
            </div>
          </div>
          
          <form onSubmit={handleGuestLookupSubmit} className="flex items-center gap-2 w-full md:w-auto shrink-0">
            <div className="relative w-full md:w-60">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="email"
                placeholder="yours@example.com"
                value={guestEmailInput}
                onChange={(e) => setGuestEmailInput(e.target.value)}
                className="w-full bg-neutral-950/70 border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-cyan-400 transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-cyan-400 text-black rounded-lg text-xs font-bold leading-none hover:bg-cyan-300 hover:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all cursor-pointer"
            >
              Verify
            </button>
          </form>
        </div>
      )}

      {/* Main Request display Container */}
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-10 shadow-lg relative overflow-hidden group min-h-[300px] flex flex-col justify-center font-sans">
        
        {/* Dynamic Glow background items */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

        {loading ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-12 relative z-10 select-none">
            <RefreshCw size={36} className="text-cyan-400 animate-spin" />
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase">Querying active ledger indices...</span>
          </div>
        ) : !activeQueryEmail ? (
          /* Case where guest hasn't typed an email yet */
          <div className="text-center py-12 px-4 space-y-5 mx-auto max-w-md relative z-10 select-none">
            <div className="mx-auto w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
              <MessageSquare size={24} className="animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Enter Email to Track</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Provide the email address you used when requesting automated agents to verify status and download turnkey script tags.
              </p>
            </div>
            <button
              onClick={() => {
                const mail = prompt("Please enter the email address:")?.trim();
                if (mail) setActiveQueryEmail(mail);
              }}
              className="px-5 py-2.5 rounded-xl bg-cyan-400 text-black text-xs font-bold transition-all hover:bg-cyan-300 font-mono uppercase tracking-wider cursor-pointer"
            >
              Check Briefing Email
            </button>
          </div>
        ) : requests.length === 0 ? (
          /* Empty state exactly matching user layout description */
          <div className="text-center py-12 px-4 space-y-6 mx-auto max-w-lg relative z-10">
            <div className="mx-auto w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-bounce duration-3000">
              <MessageSquare size={26} className="text-cyan-400" />
            </div>
            <div className="space-y-2 select-none">
              <h3 className="text-lg font-bold text-white">
                No bot requests found for <span className="text-cyan-400 underline decoration-cyan-400/40 select-all">{activeQueryEmail}</span>.
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-md mx-auto">
                Submit a new request and the admin response will appear here once it's available.
              </p>
            </div>
          </div>
        ) : (
          /* Render list of interactive requests */
          <div className="space-y-8 relative z-10 text-left">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                Active Briefings Log ({requests.length} results)
              </span>
              <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/20 border border-cyan-400/20 px-2 py-0.5 rounded">
                Verified: {activeQueryEmail}
              </span>
            </div>

            <div className="space-y-6">
              {requests.map((req) => {
                const statusTheme = 
                  req.status === "Pending" 
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-400" 
                    : req.status === "Approved" 
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                    : req.status === "Contacted"
                    ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                    : "bg-neutral-500/10 border-neutral-700 text-neutral-400";

                return (
                  <div 
                    key={req.id} 
                    className="relative border border-white/10 bg-black/40 rounded-xl p-5 sm:p-6 space-y-4 hover:border-white/15 transition-colors group/item"
                  >
                    
                    {/* Delete cross button absolutely positioned top right */}
                    <button
                      onClick={() => handleDeleteRequest(req.id)}
                      className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-rose-500/10 hover:border-rose-500/20 transition-all hover:text-rose-400 text-neutral-500 cursor-pointer"
                      title="Delete this request briefing permanently"
                    >
                      <X size={14} />
                    </button>

                    {/* Header metrics */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pr-8">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-sm font-bold text-white tracking-tight">
                            {req.category}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono tracking-wider border font-bold ${statusTheme}`}>
                            {req.status === "Pending" ? "Awaiting Review" : req.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[9px] text-neutral-500">
                          <span>Ref: {req.id}</span>
                          <span>•</span>
                          <span>{req.timestamp}</span>
                        </div>
                      </div>

                      <div className="text-[11px] font-mono text-neutral-400 space-y-0.5 select-none self-start sm:self-center">
                        <div>Platform: <span className="text-[#a855f7] font-bold">{req.platform}</span></div>
                        {req.plan && (
                          <div>Plan: <span className="text-[#22d3ee] font-bold capitalize">{req.plan}</span></div>
                        )}
                      </div>
                    </div>

                    {/* Brief description */}
                    <div className="space-y-1.5">
                      <div className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase select-none">
                        CLIENT BRIEF SPECIFICATIONS:
                      </div>
                      <p className="text-xs text-neutral-300 leading-relaxed font-sans bg-white/5 p-3 rounded-lg border border-white/5 whitespace-pre-wrap">
                        {req.description}
                      </p>
                      {req.requirements && (
                        <p className="text-[11px] text-neutral-400 italic">
                          <span className="font-semibold text-neutral-300 not-italic">Additional requirements:</span> {req.requirements}
                        </p>
                      )}
                    </div>

                    {/* Admin response layer (The requested functional highlight) */}
                    <div className="pt-3 border-t border-white/5 space-y-2 bg-[#0d0d15]/40 -mx-5 -mb-5 p-5 sm:-mx-6 sm:-mb-6 rounded-b-xl">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center text-[9px] font-bold select-none">
                          H
                        </div>
                        <span className="text-[10px] font-mono tracking-wider font-bold text-neutral-300">
                          Administrator Feedback &amp; Tuning Responses
                        </span>
                      </div>

                      {req.adminNotes ? (
                        <div className="font-sans text-xs text-neutral-200 leading-relaxed flex gap-3 bg-[#a855f7]/5 border border-[#a855f7]/25 p-3.5 rounded-lg animate-in slide-in-from-bottom-2 duration-300">
                          <CornerDownRight size={14} className="text-[#a855f7] shrink-0 mt-0.5" />
                          <div className="space-y-2">
                            <span className="text-neutral-300 italic block">
                              "{req.adminNotes}"
                            </span>
                            {req.status === "Approved" && (
                              <div className="pt-2">
                                <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono px-2 py-0.5 rounded inline-block select-none mr-2 uppercase">
                                  INTEGRATION SCRIPTS ALLOCATED
                                </span>
                                <p className="text-[11px] text-neutral-400 mt-1">
                                  Turnkey integration token is ready. Go to your Admin workspace, or register webhook scripts directly.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="flex gap-2.5 items-center font-sans text-xs text-neutral-500 italic p-1 select-none">
                          <Clock size={12} className="shrink-0" />
                          <span>Waiting for developer audit... Setup checklist will be posted as feedback here once processed.</span>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Quick Helper Tip CTA underneath the lists */}
            <div className="p-3.5 bg-cyan-950/10 border border-cyan-400/20 rounded-xl flex items-start gap-2.5 text-[11px] text-cyan-300 select-none">
              <Info size={14} className="shrink-0 mt-0.5 text-cyan-400" />
              <p className="leading-relaxed">
                <span className="font-bold text-white">Interactive Loop Tip:</span> Want to test the feedback cycle? Open another tab to log in as admin (<code className="bg-neutral-900 border border-white/10 px-1 py-0.5 rounded text-white text-[10px]">admin@aimarkaz.com</code> / password: <code className="bg-neutral-900 border border-white/10 px-1 py-0.5 rounded text-white text-[10px]">admin123</code>) via Sign In. Open the request log, add notes, update the status, and those changes will render here in real-time!
              </p>
            </div>
            
          </div>
        )}

      </div>

    </div>
  );
}
