import React, { useState, useEffect } from "react";
import { 
  Briefcase, 
  Clock, 
  Layers, 
  CornerDownRight, 
  Database, 
  Trash2, 
  CheckCircle2, 
  FileText, 
  Search, 
  Filter, 
  MessageSquare, 
  BadgeCheck, 
  Mail, 
  X,
  Settings2,
  ListFilter,
  Cpu,
  DollarSign,
  ShieldCheck,
  RefreshCw,
  Globe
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
  plan?: string;
  notes?: string;
  requirements?: string;
  status: "Pending" | "Reviewed" | "Approved" | "Contacted" | "Archived";
  adminNotes?: string;
}

export default function AdminPortal() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [editableAdminNotes, setEditableAdminNotes] = useState("");

  // Turnkey Automated Orders State
  const [activeTab, setActiveTab] = useState<"custom_requests" | "turnkey_orders">("turnkey_orders");
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<any | null>(null);
  const [selectedChatbot, setSelectedChatbot] = useState<any | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<any | null>(null);

  // Load and pre-populate request store with simulated baseline requests if empty
  const loadTurnkeyData = () => {
    const storedOrders = localStorage.getItem("aimarkaz_orders");
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (e) {
        setOrders([]);
      }
    } else {
      const mockOrders = [
        {
          orderId: "ord_E6F2D8",
          userId: "usr_alex_griffin",
          customerName: "Alex Griffin",
          customerEmail: "alex@griffingoods.com",
          botPackage: "EcommerceAssistant",
          amount: 25,
          orderStatus: "Completed",
          trainingStatus: "Ready",
          purchaseDate: new Date(Date.now() - 4 * 3600000).toLocaleDateString(),
          timestamp: new Date(Date.now() - 4 * 3600000).toLocaleString()
        },
        {
          orderId: "ord_C4B9A1",
          userId: "usr_bistro_laura",
          customerName: "Laura Dubois",
          customerEmail: "laura@laurabistro.com",
          botPackage: "RestaurantGenie",
          amount: 20,
          orderStatus: "Completed",
          trainingStatus: "Ready",
          purchaseDate: new Date(Date.now() - 24 * 3600000).toLocaleDateString(),
          timestamp: new Date(Date.now() - 24 * 3600000).toLocaleString()
        }
      ];
      const mockProfiles = [
        {
          orderId: "ord_E6F2D8",
          businessName: "Griffin Goods",
          industry: "E-Commerce",
          description: "High quality premium leather satchels, designer tech bags, and traveler canvas cases.",
          website: "www.griffingoods.store",
          contactEmail: "support@griffingoods.com",
          phone: "+1 (415) 555-8291",
          products: "Leather Satchel Classic ($240), Tech Sling Messenger ($140), Canvas Traveler pouch ($60).",
          faqs: "Q: Do you offer corporate bulk rates?\nA: Yes, starting from 15 custom items we offer up to 25% bulk rate discounts.\n\nQ: Is leather sourced ethically?\nA: Yes, all our hides are byproduct sourced from local regional ranches.",
          hours: "Mon-Sat: 10:00 AM - 7:00 PM, Sat: 11:00 AM - 5:00 PM",
          pricing: "Bespoke monogramming priced flat at $20 extra.",
          policies: "Standard 30-day exchange windows apply.",
          instructions: "Speak with premium refined tone."
        },
        {
          orderId: "ord_C4B9A1",
          businessName: "L'Aura Bistro",
          industry: "Restaurant & Food",
          description: "A fine dining Parisian-styled bistro specialized in gluten-free entrees, craft pastries, and dynamic tables reservation bookings.",
          website: "www.laurabistroseattle.com",
          contactEmail: "laura@laurabistro.com",
          phone: "+1 (206) 555-0149",
          products: "Gluten-Free Crêpes ($14), Roasted Herb Duck ($32), French Onion Soup ($12).",
          faqs: "Q: Is parking validated?\nA: Free parking validation is active on garages across the street.",
          hours: "Tue-Sun: 11:00 AM - 10:00 PM, Mon: Closed",
          pricing: "Gratuity of 18% automatically pinned on parties above 6 guests.",
          policies: "No physical animal support dogs indoors.",
          instructions: "Inject french welcoming elements (Bonjour)."
        }
      ];
      const mockChatbots = [
        {
          chatbotId: "BOT_82910",
          ownerId: "usr_alex_griffin",
          ownerEmail: "alex@griffingoods.com",
          botName: "Griffin Concierge",
          welcomeMessage: "Welcome to Griffin Goods! How can I assist you with catalog pricing or shipping returns?",
          brandColor: "#06b6d4",
          trainingStatus: "Ready",
          deploymentStatus: "Approved"
        },
        {
          chatbotId: "BOT_41930",
          ownerId: "usr_bistro_laura",
          ownerEmail: "laura@laurabistro.com",
          botName: "BistroBot",
          welcomeMessage: "Bonjour! I am BistroBot, your elegant dining assistant. Would you like to check allergen information or schedule a table?",
          brandColor: "#ec4899",
          trainingStatus: "Ready",
          deploymentStatus: "Approved"
        }
      ];
      const mockPayments = [
        {
          paymentId: "pay_A1F2D3",
          userId: "usr_alex_griffin",
          botPackageId: "ecommerce-assistant",
          amount: 25,
          paymentStatus: "Successful",
          cardholder: "Alex Griffin",
          cardNumberLast4: "4391",
          timestamp: new Date(Date.now() - 4 * 3600000).toLocaleString()
        },
        {
          paymentId: "pay_F6E5D4",
          userId: "usr_bistro_laura",
          botPackageId: "restaurant-genie",
          amount: 20,
          paymentStatus: "Successful",
          cardholder: "Laura Dubois",
          cardNumberLast4: "1094",
          timestamp: new Date(Date.now() - 24 * 3600000).toLocaleString()
        }
      ];

      localStorage.setItem("aimarkaz_orders", JSON.stringify(mockOrders));
      localStorage.setItem("aimarkaz_business_profiles", JSON.stringify(mockProfiles));
      localStorage.setItem("aimarkaz_chatbots", JSON.stringify(mockChatbots));
      localStorage.setItem("aimarkaz_payments", JSON.stringify(mockPayments));
      setOrders(mockOrders);
    }
  };

  const loadRequests = () => {
    const raw = localStorage.getItem("aimarkaz_requests");
    if (raw) {
      try {
        setRequests(JSON.parse(raw));
      } catch (e) {
        setRequests([]);
      }
    } else {
      // Baseline mock requests for an initial display
      const initialMocks: ServiceRequest[] = [
        {
          id: "req_001",
          timestamp: new Date(Date.now() - 36 * 3600 * 1000).toLocaleString(),
          fullName: "Emily Thorne",
          email: "emily@paradiserealty.com",
          companyName: "Paradise Realty Corp",
          category: "Real Estate",
          platform: "Website Widget",
          type: "custom-agent",
          description: "Seeking a conversational agent designed to qualify luxury home buyers and schedule weekend viewing slots directly. System needs synchronization into our shared real estate listing spreadsheets.",
          requirements: "Must support Google Calendar invites directly and prompt for budget categories.",
          status: "Pending",
          adminNotes: ""
        },
        {
          id: "req_002",
          timestamp: new Date(Date.now() - 12 * 3600 * 1000).toLocaleString(),
          fullName: "Michael Vance",
          email: "m.vance@retrogear.org",
          companyName: "RetroGear Apparel Ltd",
          category: "E-commerce",
          platform: "WhatsApp",
          type: "industry-inquiry",
          description: "Required support chatbot to answer basic FAQs about refunds, shipments, and inventory. Standard client packages.",
          plan: "standard",
          status: "Approved",
          adminNotes: "Pre-sales setup initialized. Handing over vector documents of client policies."
        },
        {
          id: "req_003",
          timestamp: new Date(Date.now() - 1 * 3600 * 1000).toLocaleString(),
          fullName: "Dr. Arthur Vance",
          email: "contact@clinicalvision.co",
          companyName: "Clinical Vision Partners",
          category: "Healthcare",
          platform: "Instagram",
          type: "custom-agent",
          description: "HIPAA compliant booking bot mapped for routine eye screenings and consultation routing.",
          requirements: "Integrates with patient database check. Instant referral updates.",
          status: "Contacted",
          adminNotes: "Contacted via email. Arthur was super responsive. Arranged zoom sync."
        }
      ];
      localStorage.setItem("aimarkaz_requests", JSON.stringify(initialMocks));
      setRequests(initialMocks);
    }
  };

  useEffect(() => {
    loadRequests();
    loadTurnkeyData();
  }, []);

  // Update localStorage helper
  const saveRequestsToStore = (updated: ServiceRequest[]) => {
    localStorage.setItem("aimarkaz_requests", JSON.stringify(updated));
    setRequests(updated);
  };

  // Status transition handler
  const handleUpdateStatus = (id: string, newStatus: ServiceRequest["status"]) => {
    const updated = requests.map((r) => {
      if (r.id === id) {
        const adminNotesToUse = r.id === selectedRequest?.id ? editableAdminNotes : r.adminNotes;
        const updatedReq = { ...r, status: newStatus, adminNotes: adminNotesToUse };
        if (selectedRequest?.id === id) {
          setSelectedRequest(updatedReq);
        }
        return updatedReq;
      }
      return r;
    });
    saveRequestsToStore(updated);
  };

  // Note save trigger
  const handleSaveNotes = (id: string) => {
    const updated = requests.map((r) => {
      if (r.id === id) {
        const updatedReq = { ...r, adminNotes: editableAdminNotes };
        setSelectedRequest(updatedReq);
        return updatedReq;
      }
      return r;
    });
    saveRequestsToStore(updated);
  };

  // Delete Request trigger
  const handleDeleteRequest = (id: string) => {
    const updated = requests.filter((r) => r.id !== id);
    saveRequestsToStore(updated);
    if (selectedRequest?.id === id) {
      setSelectedRequest(null);
    }
  };

  // Reset demo databases
  const handleResetData = () => {
    localStorage.removeItem("aimarkaz_requests");
    localStorage.removeItem("aimarkaz_orders");
    localStorage.removeItem("aimarkaz_business_profiles");
    localStorage.removeItem("aimarkaz_chatbots");
    localStorage.removeItem("aimarkaz_payments");
    loadRequests();
    loadTurnkeyData();
    setSelectedRequest(null);
    setSelectedOrder(null);
  };

  // Custom Requests Stats
  const totalInbound = requests.length;
  const pendingCount = requests.filter((r) => r.status === "Pending").length;
  const processedCount = requests.filter((r) => r.status === "Approved" || r.status === "Contacted").length;
  const successRatio = totalInbound ? Math.round((processedCount / totalInbound) * 100) : 100;

  // Turnkey Purchases Stats
  const totalSalesVolume = orders.reduce((acc, o) => acc + (o.amount || 20), 0);
  const readyDeployCount = orders.filter((o) => o.trainingStatus === "Ready").length;
  const activeTrainingBots = orders.filter((o) => o.trainingStatus === "Training").length;
  const pendingDeployCount = orders.filter((o) => o.trainingStatus === "Pending Approval" || o.orderStatus === "Pending").length;

  // Custom Requests filtering
  const filteredRequests = requests.filter((r) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = 
      r.fullName.toLowerCase().includes(query) ||
      r.email.toLowerCase().includes(query) ||
      (r.companyName || "").toLowerCase().includes(query) ||
      r.category.toLowerCase().includes(query) ||
      r.platform.toLowerCase().includes(query) ||
      r.description.toLowerCase().includes(query);

    const matchesStatus = statusFilter === "All" || r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Turnkey Orders filtering
  const filteredOrders = orders.filter((o) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      o.customerName.toLowerCase().includes(query) ||
      o.customerEmail.toLowerCase().includes(query) ||
      o.botPackage.toLowerCase().includes(query) ||
      o.orderId.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" ||
      o.trainingStatus === statusFilter ||
      (statusFilter === "Ready" && o.trainingStatus === "Ready") ||
      (statusFilter === "Training" && o.trainingStatus === "Training") ||
      (statusFilter === "Pending Approval" && o.trainingStatus === "Pending Approval");

    return matchesSearch && matchesStatus;
  });

  // Turnkey selected order resolver
  const handleSelectOrder = (ord: any) => {
    setSelectedOrder(ord);
    
    // Lookup associated profile
    const profiles = JSON.parse(localStorage.getItem("aimarkaz_business_profiles") || "[]");
    const foundProfile = profiles.find((p: any) => p.orderId === ord.orderId);
    setSelectedProfile(foundProfile || null);

    // Lookup associated chatbot
    const chatbots = JSON.parse(localStorage.getItem("aimarkaz_chatbots") || "[]");
    const foundChatbot = chatbots.find((c: any) => c.ownerEmail === ord.customerEmail || c.botName.toLowerCase() === ord.botPackage.toLowerCase() || c.chatbotId);
    setSelectedChatbot(foundChatbot || null);

    // Lookup associated payment
    const payments = JSON.parse(localStorage.getItem("aimarkaz_payments") || "[]");
    const foundPayment = payments.find((p: any) => p.userId === ord.userId);
    setSelectedPayment(foundPayment || null);
  };

  // Turnkey order actions
  const handleUpdateOrderStatus = (orderId: string, newTrainingStatus: string, newOrderStatus?: string) => {
    const updated = orders.map((o) => {
      if (o.orderId === orderId) {
        const up = { 
          ...o, 
          trainingStatus: newTrainingStatus, 
          orderStatus: newOrderStatus || o.orderStatus 
        };
        if (selectedOrder?.orderId === orderId) {
          setSelectedOrder(up);
        }
        return up;
      }
      return o;
    });
    localStorage.setItem("aimarkaz_orders", JSON.stringify(updated));
    setOrders(updated);

    // Sync corresponding chatbot deployment state if match
    const chatbots = JSON.parse(localStorage.getItem("aimarkaz_chatbots") || "[]");
    const updatedBots = chatbots.map((c: any) => {
      if (c.ownerEmail === selectedOrder?.customerEmail) {
        return { 
          ...c, 
          trainingStatus: newTrainingStatus === "Ready" ? "Ready" : newTrainingStatus,
          deploymentStatus: newTrainingStatus === "Ready" ? "Approved" : "Pending" 
        };
      }
      return c;
    });
    localStorage.setItem("aimarkaz_chatbots", JSON.stringify(updatedBots));
  };

  const [retrainingId, setRetrainingId] = useState<string | null>(null);
  const handleRetrainTurnkeyBot = (orderId: string) => {
    setRetrainingId(orderId);
    setTimeout(() => {
      setRetrainingId(null);
      handleUpdateOrderStatus(orderId, "Ready", "Completed");
    }, 1500);
  };

  const handleDeleteTurnkeyOrder = (orderId: string) => {
    const updated = orders.filter((o) => o.orderId !== orderId);
    localStorage.setItem("aimarkaz_orders", JSON.stringify(updated));
    setOrders(updated);
    
    const profiles = JSON.parse(localStorage.getItem("aimarkaz_business_profiles") || "[]");
    localStorage.setItem("aimarkaz_business_profiles", JSON.stringify(profiles.filter((p: any) => p.orderId !== orderId)));

    setSelectedOrder(null);
    setSelectedProfile(null);
    setSelectedChatbot(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300">
      
      {/* Portal Top Headers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-rose-500/35 bg-rose-500/10 text-[10px] font-mono tracking-widest text-[#ec4899] font-bold uppercase select-none mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
            AIMarkaz Desk dispatch
          </div>
          <h1 className="text-3xl font-bold font-sans text-white tracking-tight">
            Admin Workspace Controller
          </h1>
          <p className="text-xs text-neutral-400 mt-1 max-w-xl">
            Monitor turnkey purchased bots, track training statuses, deploy client scripts, or manage standard custom agent inquiries.
          </p>
        </div>

        {/* Restore baseline stats buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleResetData}
            className="px-4 py-2 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 rounded-xl text-neutral-400 hover:text-white text-xs font-mono select-none transition-all cursor-pointer"
          >
            Reset Master Database
          </button>
        </div>
      </div>

      {/* Dynamic Navigation Mode Switch Tab Bar */}
      <div className="flex border-b border-white/10 mb-8 select-none">
        <button
          onClick={() => {
            setActiveTab("turnkey_orders");
            setSelectedRequest(null);
            setStatusFilter("All");
            setSearchQuery("");
          }}
          className={`px-6 py-3.5 text-xs font-mono font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "turnkey_orders"
              ? "text-cyan-400 border-cyan-400 bg-cyan-950/10"
              : "text-neutral-500 border-transparent hover:text-neutral-300"
          }`}
        >
          <Cpu size={14} className={activeTab === "turnkey_orders" ? "animate-spin text-cyan-400" : ""} />
          Turnkey Bot Purchases ({orders.length})
        </button>
        <button
          onClick={() => {
            setActiveTab("custom_requests");
            setSelectedOrder(null);
            setStatusFilter("All");
            setSearchQuery("");
          }}
          className={`px-6 py-3.5 text-xs font-mono font-bold tracking-wider uppercase border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === "custom_requests"
              ? "text-rose-455 border-rose-500 bg-rose-950/10"
              : "text-neutral-500 border-transparent hover:text-neutral-300"
          }`}
        >
          <Mail size={14} />
          Custom Dossier Inquiries ({requests.length})
        </button>
      </div>

      {/* Dynamic Statistics Cards Strip Grid based on activeTab */}
      {activeTab === "custom_requests" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 select-none">
          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Total Queries</span>
              <span className="text-2xl font-bold text-white mt-1 block">{totalInbound}</span>
            </div>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Database size={18} />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Pending Review</span>
              <span className="text-2xl font-bold text-rose-400 mt-1 block">{pendingCount}</span>
            </div>
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <Clock size={18} />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Completed Tasks</span>
              <span className="text-2xl font-bold text-emerald-400 mt-1 block">{processedCount}</span>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <CheckCircle2 size={18} />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Onboarding Ratio</span>
              <span className="text-2xl font-bold text-purple-400 mt-1 block">{successRatio}%</span>
            </div>
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <BadgeCheck size={18} />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 select-none">
          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Monthly Recurring Sales</span>
              <span className="text-2xl font-bold text-emerald-400 mt-1 block">${totalSalesVolume} / mo</span>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <DollarSign size={18} />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Active Trained Bots</span>
              <span className="text-2xl font-bold text-cyan-400 mt-1 block">{readyDeployCount}</span>
            </div>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <ShieldCheck size={18} />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Active Training Clusters</span>
              <span className="text-2xl font-bold text-amber-400 mt-1 block">{activeTrainingBots}</span>
            </div>
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Cpu size={18} className="animate-spin duration-3000" />
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">Pending Deploy Approval</span>
              <span className="text-2xl font-bold text-purple-400 mt-1 block">{pendingDeployCount}</span>
            </div>
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Layers size={18} />
            </div>
          </div>
        </div>
      )}

      {/* Main filter, search and list core layouts representing requests / orders directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left main directory list section */}
        <div className={`space-y-4 ${((activeTab === "custom_requests" && selectedRequest) || (activeTab === "turnkey_orders" && selectedOrder)) ? "lg:col-span-7" : "lg:col-span-12"}`}>
          
          {/* Internal search toolbar */}
          <div className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:max-w-xs">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder={activeTab === "custom_requests" ? "Search descriptions, name, mail..." : "Search Order ID, brand, customer..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white placeholder-neutral-500 outline-none focus:border-cyan-500/50 transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 hover:text-white"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Status filtering filters */}
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto justify-end">
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 mr-1.5 flex items-center gap-1">
                <ListFilter size={11} />
                Filter:
              </span>
              {activeTab === "custom_requests" ? (
                ["All", "Pending", "Approved", "Contacted", "Archived"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all uppercase tracking-wide select-none cursor-pointer border ${
                      statusFilter === st
                        ? "text-[#ec4899] bg-[#ec4899]/10 border-[#ec4899]/30 font-bold"
                        : "text-neutral-500 border-transparent hover:text-slate-300"
                    }`}
                  >
                    {st}
                  </button>
                ))
              ) : (
                ["All", "Ready", "Training", "Pending Approval"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all uppercase tracking-wide select-none cursor-pointer border ${
                      statusFilter === st
                        ? "text-cyan-400 bg-cyan-950/30 border-cyan-500/30 font-bold"
                        : "text-neutral-500 border-transparent hover:text-slate-300"
                    }`}
                  >
                    {st}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* List items representation (Conditional activeTab) */}
          <div className="space-y-3">
            {activeTab === "custom_requests" ? (
              filteredRequests.length === 0 ? (
                <div className="text-center py-16 rounded-2xl border border-dashed border-white/10 bg-white/5 p-6">
                  <Settings2 size={32} className="mx-auto text-neutral-600 mb-3 animate-pulse" />
                  <p className="font-mono text-xs text-neutral-400">No client service requests matched your filtering conditions.</p>
                </div>
              ) : (
                filteredRequests.map((req) => {
                  const isSelected = selectedRequest?.id === req.id;
                  const badgeStyleMap = {
                    Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                    Approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                    Contacted: "bg-sky-500/10 text-sky-400 border-sky-500/20",
                    Archived: "bg-neutral-500/15 text-neutral-400 border-white/5"
                  };
                  const badgeStyle = badgeStyleMap[req.status] || "bg-neutral-500/10 text-neutral-400 border-transparent";

                  return (
                    <div
                      key={req.id}
                      onClick={() => {
                        setSelectedRequest(req);
                        setEditableAdminNotes(req.adminNotes || "");
                      }}
                      className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left relative overflow-hidden group ${
                        isSelected 
                          ? "bg-white/10 border-rose-500 shadow-[0_0_20px_rgba(236,72,153,0.1)]"
                          : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/7 animate-in fade-in"
                      }`}
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono mb-2">
                            <span className={`px-2 py-0.5 rounded border ${badgeStyle} text-[9px] uppercase font-bold tracking-wider`}>
                              {req.status}
                            </span>
                            <span className="text-neutral-500">•</span>
                            <span className="text-neutral-400">{req.timestamp}</span>
                            <span className="text-neutral-500">•</span>
                            <span className="text-cyan-400 bg-cyan-950/20 px-1.5 py-0.5 rounded text-[8px] uppercase font-medium">
                              {req.type === "custom-agent" ? "Custom Dossier" : "Industry Blueprint Inquiry"}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                            {req.fullName}
                            {req.companyName && (
                              <span className="text-xs text-neutral-400 font-normal">({req.companyName})</span>
                            )}
                          </h3>

                          <div className="text-[11px] font-mono text-neutral-400 mt-1 flex items-center gap-1.5">
                            <span className="text-neutral-500">Industry:</span> 
                            <span className="text-white font-semibold">{req.category}</span>
                            <span className="text-neutral-600">|</span>
                            <span className="text-neutral-500">Platform:</span> 
                            <span className="text-cyan-400 font-semibold">{req.platform}</span>
                          </div>

                          <p className="text-xs text-neutral-400 mt-2.5 leading-relaxed line-clamp-2">
                            {req.description}
                          </p>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if(confirm("Confirm removal of this user request configuration?")) {
                              handleDeleteRequest(req.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-white/5 bg-black/40 text-neutral-500 hover:text-rose-400 hover:border-rose-500/30 transition-all cursor-pointer self-start grow-0 shrink-0"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {req.adminNotes && (
                        <div className="mt-3 pt-2.5 border-t border-white/5 text-[11px] font-mono text-neutral-400 flex items-start gap-2 select-text bg-black/25 p-2 rounded-lg leading-relaxed">
                          <CornerDownRight size={11} className="text-[#ec4899] shrink-0 mt-1" />
                          <div>
                            <span className="text-slate-400 uppercase text-[9px] font-bold block mb-0.5">Admin Dispatch Output log:</span>
                            <span className="text-neutral-300 italic">"{req.adminNotes}"</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )
            ) : (
              /* Turnkey purchases list rendering */
              filteredOrders.length === 0 ? (
                <div className="text-center py-16 rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 select-none">
                  <Settings2 size={32} className="mx-auto text-neutral-600 mb-3 animate-pulse" />
                  <p className="font-mono text-xs text-neutral-400">No turnkey automated chatbot purchases match this filter.</p>
                </div>
              ) : (
                filteredOrders.map((ord) => {
                  const isSelected = selectedOrder?.orderId === ord.orderId;
                  
                  // Status colours
                  const ordBadgeStyleMap: Record<string, string> = {
                    "Ready": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                    "Training": "bg-amber-500/10 text-amber-400 border-amber-500/20",
                    "Pending Approval": "bg-purple-500/10 text-purple-400 border-purple-500/20"
                  };
                  const badgeStyle = ordBadgeStyleMap[ord.trainingStatus] || "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";

                  return (
                    <div
                      key={ord.orderId}
                      onClick={() => handleSelectOrder(ord)}
                      className={`p-5 rounded-2xl border transition-all duration-300 text-left cursor-pointer relative overflow-hidden group ${
                        isSelected 
                          ? "bg-white/10 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]"
                          : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/7"
                      }`}
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          {/* Order metadata tag bar */}
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono mb-2">
                            <span className="text-cyan-400 bg-cyan-950/20 px-1.5 py-0.5 rounded text-[8px] uppercase font-bold tracking-widest border border-cyan-400/10">
                              ORDER_ID: #{ord.orderId}
                            </span>
                            <span className="text-neutral-500">•</span>
                            <span className="text-neutral-400">Purchased: {ord.purchaseDate}</span>
                            <span className="text-neutral-500">•</span>
                            <span className={`px-2 py-0.5 rounded border ${badgeStyle} text-[8px] uppercase font-bold`}>
                              AI STATUS: {ord.trainingStatus}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                            {ord.customerName}
                            <span className="text-xs text-neutral-400 font-normal">({ord.customerEmail})</span>
                          </h3>

                          <div className="text-[11px] font-mono text-neutral-400 mt-2 flex items-center gap-3">
                            <span className="text-neutral-500">Package:</span> 
                            <span className="text-cyan-300 font-bold bg-cyan-900/20 px-2 py-0.5 rounded">{ord.botPackage}</span>
                            <span className="text-neutral-600">|</span>
                            <span className="text-neutral-500">Sales Cost:</span> 
                            <span className="text-emerald-400 font-extrabold">${ord.amount}/month</span>
                            <span className="text-neutral-600">|</span>
                            <span className="text-neutral-500">Billing:</span>
                            <span className="text-neutral-300">Simulated Card (Visa)</span>
                          </div>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if(confirm("Permanently wipe this automated turnkey purchase record?")) {
                              handleDeleteTurnkeyOrder(ord.orderId);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-white/5 bg-black/40 text-neutral-500 hover:text-rose-400 hover:border-rose-500/30 transition-all cursor-pointer self-start grow-0 shrink-0"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )
            )}
          </div>
        </div>

        {/* Right Active request / order detailed inspect column */}
        {activeTab === "custom_requests" ? (
          /* Custom Request inspector */
          selectedRequest && (
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl relative space-y-6 lg:sticky lg:top-24 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-rose-500" />
              
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block select-none">
                    INQUIRY INSPECTOR
                  </span>
                  <span className="text-xs font-mono text-rose-400 tracking-wider font-bold mt-1 block">
                    REF_ID: #{selectedRequest.id}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="p-1.5 rounded-lg border border-white/10 text-neutral-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-black/30 border border-white/5 rounded-xl space-y-2">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">CLIENT PROFILE</span>
                  <h4 className="text-lg font-bold text-white tracking-tight">{selectedRequest.fullName}</h4>
                  {selectedRequest.companyName && (
                    <p className="text-xs text-neutral-400 leading-none">
                      Corporate: <span className="text-white">{selectedRequest.companyName}</span>
                    </p>
                  )}
                  <div className="flex items-center gap-1 text-xs text-rose-400 font-mono pt-1">
                    <Mail size={12} className="shrink-0" />
                    <a href={`mailto:${selectedRequest.email}`} className="hover:underline select-all">
                      {selectedRequest.email}
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">SPECIFICATION ARTIFACTS</span>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-lg border border-white/5 bg-[#020308]/60">
                      <span className="text-[9px] text-neutral-400 block mb-0.5 select-none font-bold">Target Segment</span>
                      <span className="text-white font-bold">{selectedRequest.category}</span>
                    </div>
                    <div className="p-2.5 rounded-lg border border-white/5 bg-[#020308]/60">
                      <span className="text-[9px] text-neutral-400 block mb-0.5 select-none font-bold">Integration Outlet</span>
                      <span className="text-cyan-400 font-bold">{selectedRequest.platform}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-black/10 border border-white/5 rounded-xl space-y-1">
                    <span className="text-[9px] font-mono text-neutral-400 block select-none">Workload Scope Brief</span>
                    <p className="text-xs text-slate-300 leading-relaxed select-text font-serif">
                      "{selectedRequest.description}"
                    </p>
                  </div>

                  {selectedRequest.requirements && (
                    <div className="p-3 bg-black/10 border border-white/5 rounded-xl space-y-1">
                      <span className="text-[9px] font-mono text-neutral-400 block select-none">Additional Code requirements</span>
                      <p className="text-xs text-slate-300 leading-relaxed select-text">
                        {selectedRequest.requirements}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-3 border-t border-white/5">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">DISPATCH STATUS MUTATION</span>
                  <div className="flex flex-wrap gap-1.5 select-none">
                    {(["Pending", "Approved", "Contacted", "Archived"] as ServiceRequest["status"][]).map((status) => (
                      <button
                        key={status}
                        onClick={() => handleUpdateStatus(selectedRequest.id, status)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all uppercase tracking-wide cursor-pointer text-[10px] border ${
                          selectedRequest.status === status
                            ? "text-rose-400 bg-rose-950/20 border-rose-500/40 font-bold"
                            : "text-neutral-400 border-white/5 hover:border-white/15 bg-white/5 hover:bg-white/10"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="admin-notes" className="text-[9px] font-mono text-neutral-400 uppercase block select-none">
                      Review notes log
                    </label>
                    <textarea
                      id="admin-notes"
                      rows={3}
                      value={editableAdminNotes}
                      onChange={(e) => setEditableAdminNotes(e.target.value)}
                      placeholder="Enter communications notes..."
                      className="w-full bg-black/30 border border-white/15 rounded-xl p-3 text-xs text-white placeholder-neutral-600 outline-none focus:border-cyan-500/50 transition-colors resize-none font-mono"
                    />
                    <button
                      onClick={() => handleSaveNotes(selectedRequest.id)}
                      className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-[10px] font-mono tracking-wider uppercase font-bold transition-all cursor-pointer"
                    >
                      Save log notes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        ) : (
          /* Turnkey Bot purchases detailed inspector */
          selectedOrder && (
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl relative space-y-6 lg:sticky lg:top-24 max-h-[85vh] overflow-y-auto scrollbar-thin animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
              
              <div className="flex justify-between items-start gap-4 select-none">
                <div>
                  <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                    TURNKEY ORDER DOSSIER
                  </span>
                  <span className="text-xs font-mono text-cyan-400 tracking-wider font-bold mt-1 block">
                    ID: #{selectedOrder.orderId}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedOrder(null);
                    setSelectedProfile(null);
                    setSelectedChatbot(null);
                  }}
                  className="p-1.5 rounded-lg border border-white/10 text-neutral-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-300 font-sans">
                
                {/* 1. Client Company details */}
                <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-2">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">CUSTOMER PROFILE</span>
                  <div className="text-sm font-bold text-white tracking-tight flex items-center justify-between">
                    <span>{selectedOrder.customerName}</span>
                    <span className="font-mono text-[9px] text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.5 rounded font-normal">Settled</span>
                  </div>
                  <p className="text-[11px] text-neutral-400 select-all leading-none font-mono">
                    Email: <a href={`mailto:${selectedOrder.customerEmail}`} className="text-cyan-400 hover:underline">{selectedOrder.customerEmail}</a>
                  </p>
                  
                  {selectedProfile && (
                    <div className="border-t border-white/5 pt-2 mt-2 space-y-1 bg-black/20 p-2.5 rounded-lg">
                      <p className="font-sans font-semibold text-white">Brand: {selectedProfile.businessName}</p>
                      <p className="text-[11px] text-neutral-400">Industry: {selectedProfile.industry}</p>
                      <p className="text-[11px] text-neutral-400">Phone: {selectedProfile.phone || "Not custom listed"}</p>
                      {selectedProfile.website && (
                        <p className="text-[11px] font-mono text-cyan-400 hover:underline flex items-center gap-1">
                          <Globe size={11} /> {selectedProfile.website}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* 2. Chatbot custom branding parameters */}
                {selectedChatbot && (
                  <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-2.5">
                    <span className="text-[9px] font-mono text-purple-400 uppercase block select-none font-bold">AI CONFIG &amp; PERSONALITY</span>
                    <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                      <div className="p-2 border border-white/5 bg-neutral-950 rounded">
                        <span className="text-neutral-500 block mb-0.5">Custom Bot Name</span>
                        <strong className="text-white">{selectedChatbot.botName || selectedOrder.botPackage}</strong>
                      </div>
                      <div className="p-2 border border-white/5 bg-neutral-950 rounded flex items-center gap-1.5">
                        <div className="w-4 h-4 border border-white/15 rounded" style={{ backgroundColor: selectedChatbot.brandColor || "#06b6d4" }} />
                        <div>
                          <span className="text-neutral-500 block mb-0.5">Hex Accent</span>
                          <strong className="text-white text-[9px] uppercase">{selectedChatbot.brandColor || "#06b6d4"}</strong>
                        </div>
                      </div>
                    </div>
                    <div className="p-2.5 bg-neutral-950 border border-white/5 rounded-lg leading-relaxed font-serif">
                      <span className="text-[9px] font-mono text-neutral-500 block mb-1">First Greeting Message</span>
                      "{selectedChatbot.welcomeMessage}"
                    </div>
                  </div>
                )}

                {/* 3. Knowledge Base Ingestions */}
                {selectedProfile && (
                  <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-3">
                    <span className="text-[9px] font-mono text-emerald-400 uppercase block select-none font-bold">RECONSTRUCTED VECTOR DIRECTORY</span>
                    
                    <div className="space-y-2 select-text font-mono text-[10px] leading-relaxed">
                      <div>
                        <span className="text-neutral-500 block mb-0.5">Brand Overview:</span>
                        <p className="text-neutral-300 italic p-2 bg-neutral-950 rounded border border-white/5 font-sans font-light">"{selectedProfile.description}"</p>
                      </div>
                      
                      {selectedProfile.products && (
                        <div>
                          <span className="text-neutral-500 block mb-0.5">Products Catalog:</span>
                          <p className="text-neutral-300 italic p-2 bg-neutral-950 rounded border border-white/5 font-sans font-light">"{selectedProfile.products}"</p>
                        </div>
                      )}

                      {selectedProfile.faqs && (
                        <div>
                          <span className="text-neutral-500 block mb-0.5">Ingested Q&amp;A FAQ sets:</span>
                          <pre className="text-[9px] text-[#06b6d4] bg-[#020308]/70 p-2.5 rounded border border-white/5 leading-normal max-h-24 overflow-y-auto whitespace-pre-wrap font-mono">{selectedProfile.faqs}</pre>
                        </div>
                      )}

                      {selectedProfile.policies && (
                        <div>
                          <span className="text-neutral-500 block mb-0.5">Refund Policies &amp; Safeguards:</span>
                          <p className="text-neutral-300 italic p-1.5 bg-neutral-950 rounded border border-white/5 font-sans font-light">"{selectedProfile.policies}"</p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2 text-[9px]">
                        <div>
                          <span className="text-neutral-500 block mb-0.5 font-sans">Operating hours:</span>
                          <span className="text-xs text-white block font-sans">{selectedProfile.hours || "9-5"}</span>
                        </div>
                        <div>
                          <span className="text-neutral-500 block mb-0.5 font-sans font-bold">Special pricing policies:</span>
                          <span className="text-xs text-white block font-sans">{selectedProfile.pricing || "Stated terms value"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Interactive administrative command controls */}
                <div className="space-y-3 pt-3 border-t border-white/10 bg-black/10 p-3 rounded-xl">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block select-none">DELIVERY DISPATCH CONSOLE</span>
                  <div className="flex flex-wrap gap-2">
                    
                    {/* Approve Deployment Button */}
                    <button
                      onClick={() => handleUpdateOrderStatus(selectedOrder.orderId, "Ready", "Completed")}
                      disabled={selectedOrder.trainingStatus === "Ready"}
                      className={`px-3 py-2 font-mono text-[9px] font-bold tracking-widest uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1 border leading-none ${
                        selectedOrder.trainingStatus === "Ready"
                          ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/20 cursor-not-allowed"
                          : "bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold border-transparent"
                      }`}
                    >
                      <CheckCircle2 size={11} />
                      {selectedOrder.trainingStatus === "Ready" ? "Active / In Production" : "Approve Deployment"}
                    </button>

                    {/* Retrain Model Vector trigger */}
                    <button
                      onClick={() => handleRetrainTurnkeyBot(selectedOrder.orderId)}
                      disabled={retrainingId === selectedOrder.orderId}
                      className="px-3 py-2 bg-cyan-500 hover:bg-cyan-400 text-black border-transparent font-mono text-[9px] font-extrabold tracking-widest uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1 leading-none animate-pulse"
                    >
                      <RefreshCw size={11} className={retrainingId === selectedOrder.orderId ? "animate-spin" : ""} />
                      {retrainingId === selectedOrder.orderId ? "Rebuilding Vectors..." : "Retrain Knowledge Base"}
                    </button>
                    
                    {/* Reject / Hold Deployment */}
                    <button
                      onClick={() => handleUpdateOrderStatus(selectedOrder.orderId, "Pending Approval", "Pending")}
                      disabled={selectedOrder.trainingStatus === "Pending Approval"}
                      className="px-3 py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-white/5 font-mono text-[9px] uppercase rounded-lg transition-all cursor-pointer inline-flex items-center gap-1"
                    >
                      Hold Deploy
                    </button>

                  </div>
                </div>

              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
}


