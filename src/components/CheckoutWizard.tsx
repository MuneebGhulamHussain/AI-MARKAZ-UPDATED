import React, { useState, useEffect } from "react";
import { 
  CreditCard, 
  Building2, 
  Cpu, 
  Sparkles, 
  Copy, 
  Check, 
  HelpCircle, 
  ExternalLink,
  MapPin, 
  Clock, 
  ShieldCheck, 
  Send, 
  ChevronRight, 
  ArrowLeft,
  Settings,
  RefreshCw,
  MessageSquare,
  Lock,
  MessageCircle,
  FileText,
  Palette,
  Image,
  Globe,
  DollarSign
} from "lucide-react";
import { BotPackage } from "../types";

interface CheckoutWizardProps {
  bot: BotPackage;
  currentUser: { email: string; role: "user" | "admin" } | null;
  onBack: () => void;
  triggerToast: (title: string, message: string) => void;
  onCompleteOrder: () => void;
}

export default function CheckoutWizard({ 
  bot, 
  currentUser, 
  onBack, 
  triggerToast,
  onCompleteOrder
}: CheckoutWizardProps) {
  // Wizard Stages: 'payment' | 'business_form' | 'training' | 'delivery'
  const [stage, setStage] = useState<"payment" | "business_form" | "training" | "delivery">("payment");

  // --- Stage 1 State: Simulated Payment Form ---
  const [paymentForm, setPaymentForm] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    billingEmail: currentUser?.email || ""
  });
  const [cardFocused, setCardFocused] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // --- Stage 2 State: Business Information Form ---
  const [bizForm, setBizForm] = useState({
    // Business Info
    businessName: "",
    industryType: bot.name === "RestaurantGenie" ? "Restaurant & Food" : bot.name === "PropertyAssist" ? "Real Estate" : bot.name === "EcommerceAssistant" ? "E-Commerce" : "General Support",
    businessDescription: "",
    websiteUrl: "",
    contactEmail: currentUser?.email || "",
    phoneNumber: "",
    
    // Knowledge Base Data
    productsInfo: "",
    faqs: "",
    businessHours: "Mon-Fri: 9:00 AM - 6:00 PM, Sat: 10:00 AM - 4:00 PM, Sun: Closed",
    pricingInfo: "",
    companyPolicies: "Standard 14-day replacement, refunds on defective units.",
    additionalInstructions: "",
    
    // Branding
    botName: bot.name,
    welcomeMessage: `Hi! Welcome to ${bot.name}. How can we assist you today?`,
    brandColor: "#06b6d4", // cyan
    companyLogo: "logo1"
  });

  // Prefill templates matching specific ready-to-use bot for a beautiful experience
  useEffect(() => {
    if (bot.id === "restaurant-genie") {
      setBizForm(prev => ({
        ...prev,
        businessName: "L'Aura Bistro",
        businessDescription: "A fine dining Parisian-styled bistro specialized in gluten-free entrees, craft pastries, and dynamic tables reservation bookings.",
        websiteUrl: "www.laurabistroseattle.com",
        productsInfo: "Gluten-Free Crêpes ($14), Roasted Herb Duck ($32), French Onion Soup ($12), Creme Brûlée ($10). Private group events up to 40 seats.",
        faqs: "Q: Do you offer vegan options?\nA: Yes, all our pasta dishes can be prepared with house vegan cheese.\n\nQ: Is parking validated?\nA: Free parking validation is active on municipal garages across the street on weekends.",
        pricingInfo: "Lunch averages $15-$25 per person. Dinner averages $30-$60 per person.",
        botName: "BistroBot",
        welcomeMessage: "Bonjour! I am BistroBot, your elegant dining concierge. Would you like to book a table, or scan our food allergy menus today?"
      }));
    } else if (bot.id === "property-assist") {
      setBizForm(prev => ({
        ...prev,
        businessName: "Evergreen Realty",
        businessDescription: "Boutique residential real estate brokerage operating across Bellevue and Seattle North-End areas.",
        websiteUrl: "www.evergreenrealty.com",
        productsInfo: "Luxury Condos, Lakefront Duplexes, Single Family Cottages, Rentals screening.",
        faqs: "Q: What documentation is required for renters pre-approval?\nA: Proof of income (3x rent), government ID, and past rental referrals.\n\nQ: How do we schedule a walk-through?\nA: Select any vacant listing and slot a timeframe using our live calendar.",
        pricingInfo: "Home brokerage commission capped at 2.5% for prime listings.",
        botName: "RE Assist",
        welcomeMessage: "Welcome to Evergreen Realty! I can match listing budgets, explain rental rules, or schedule a home tour with our agents immediately."
      }));
    } else if (bot.id === "ecommerce-assistant") {
      setBizForm(prev => ({
        ...prev,
        businessName: "Glitch Fashion",
        businessDescription: "Techwear streetwear apparel retailer offering high-performance waterproof windbreakers, tactical cargo, and modular accessories.",
        websiteUrl: "www.glitchfashion.co",
        productsInfo: "Sleek Anorak [$120], Stealth Cargo Pants [$95], Modular Utility Harness [$45].",
        faqs: "Q: Are returns accepted?\nA: Yes, we provide 30-day risk-free courier returns inside original boxes.\n\nQ: Do you ship globally?\nA: Fast international delivery is handled with custom tax tracking.",
        pricingInfo: "Free express delivery for any orders cumulative value over $150.",
        botName: "Urban Bot",
        welcomeMessage: "Wired in! I am Urban Bot, your streetwear guide. Ask me about sizing, tracking order state, or active coupon drops!"
      }));
    } else {
      setBizForm(prev => ({
        ...prev,
        businessName: "SaaSified Corp",
        businessDescription: "Global cloud platform distributing workflow task utilities and continuous DevOps integration tools.",
        websiteUrl: "www.saasified.io",
        productsInfo: "Core Task Tracker ($9/seat), Database Cluster Sync ($29/node), Professional Audit logs dashboard ($99/mo).",
        faqs: "Q: Do you have a direct developer API?\nA: Yes, complete documentation is live at developers.saasified.io.\n\nQ: Can we cancel plan cycles anytime?\nA: Absolutely, cancel your active subscriptions inside user account configurations.",
        pricingInfo: "All plans offer risk-free starter trial for initial 14 calendar days.",
        botName: "SaaS Support",
        welcomeMessage: "Hello! I am SaaS Support Bot. Let's troubleshoot deployment lines or walk through plan updates."
      }));
    }
  }, [bot]);

  // --- Stage 3 State: Training Simulator Logs ---
  const [trainingLogs, setTrainingLogs] = useState<string[]>([]);
  const [trainingProgress, setTrainingProgress] = useState(0);

  // --- Stage 4 State: Interactive Dashboard Sandbox Chat ---
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([]);
  const [userInput, setUserInput] = useState("");
  const [embedCopied, setEmbedCopied] = useState(false);

  // Generate unique IDs for mock database entries
  const [ids] = useState({
    userId: currentUser ? "usr_" + currentUser.email.split("@")[0] : "usr_guest_" + Math.random().toString(36).substring(2, 6),
    paymentId: "pay_" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    orderId: "ord_" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    chatbotId: "BOT_" + Math.floor(10000 + Math.random() * 90000)
  });

  // Card Format Helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    setPaymentForm(prev => ({
      ...prev,
      cardNumber: parts.length > 0 ? parts.join(" ") : value
    }));
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    }
    setPaymentForm(prev => ({ ...prev, expiryDate: value }));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    setPaymentForm(prev => ({ ...prev, cvv: value }));
  };

  const handlePrefillSandboxDetails = () => {
    setPaymentForm({
      cardholderName: currentUser ? currentUser.email.split("@")[0].toUpperCase() : "MUNEEB GHULAM HUSSAIN",
      cardNumber: "4242 4242 4242 4242",
      expiryDate: "12/29",
      cvv: "321",
      billingEmail: currentUser?.email || "muneeb.ghulamhussain1@gmail.com"
    });
    triggerToast("Demo Mode", "Sandbox mock credit card loaded successfully!");
  };

  // Trigger simulated payment processing
  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentForm.cardholderName || !paymentForm.cardNumber || !paymentForm.expiryDate || !paymentForm.cvv || !paymentForm.billingEmail) {
      triggerToast("Form Validation", "Please fill in all simulated payment fields.");
      return;
    }

    setPaymentLoading(true);
    triggerToast("Contacting Gateway", "Simulating secure payment payload exchange...");

    setTimeout(() => {
      setPaymentLoading(false);
      setPaymentSuccess(true);
      triggerToast("Payment Successful!", `Thank you for purchasing ${bot.name} package.`);
      
      // Advance stage automatically with slight delay
      setTimeout(() => {
        setStage("business_form");
      }, 1500);
    }, 2000);
  };

  // Start Automated AI Training
  const triggerTraining = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizForm.businessName || !bizForm.businessDescription || !bizForm.botName) {
      triggerToast("Configuration Error", "Please provide key business name, description, and chatbot welcome credentials.");
      return;
    }

    setStage("training");
    setTrainingProgress(0);
    setTrainingLogs(["Initializing Cloud training clusters...", "Creating persistent model wrappers..."]);

    const logsList = [
      { prg: 10, log: "Allocating private vector context workspace inside AIMarkaz Sandbox..." },
      { prg: 22, log: `Parsing primary business metrics: '${bizForm.businessName}' (${bizForm.industryType})` },
      { prg: 35, log: "Scrubbing Knowledge Base for entities, custom pricing indices, and policies..." },
      { prg: 48, log: `Synthesizing neural assets: Embedding product descriptions with 1536-dim vector weights...` },
      { prg: 60, log: "Feeding Q&A tokens to fine-tuning pipelines. Generating response safeguards..." },
      { prg: 72, log: `Applying corporate visual templates (Primary Hex: ${bizForm.brandColor}). Mapping brand anchors...` },
      { prg: 85, log: "Validating fallbacks: Pre-testing fallback response handlers for unrecognized intents..." },
      { prg: 95, log: "Compiling standalone web JS launcher script and generating API token keys..." },
      { prg: 100, log: "Congratulations! Your chatbot instance is fully deployed and trained." }
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logsList.length) {
        const item = logsList[currentLogIndex];
        setTrainingProgress(item.prg);
        setTrainingLogs(prev => [...prev, item.log]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        saveOrderToMockDatabase(); // Save to local storage mock Tables
        
        // Initial setup for the sandbox chatbot response
        setChatMessages([
          { sender: "bot", text: bizForm.welcomeMessage }
        ]);

        triggerToast("Bot Completed!", "Turnkey AI agent training has completed successfully!");
      }
    }, 900);
  };

  // Write finalized records into consolidated localStorage tables representing the request schema
  const saveOrderToMockDatabase = () => {
    // 1. Fetch tables or create
    const users = JSON.parse(localStorage.getItem("aimarkaz_users") || "[]");
    const payments = JSON.parse(localStorage.getItem("aimarkaz_payments") || "[]");
    const orders = JSON.parse(localStorage.getItem("aimarkaz_orders") || "[]");
    const profiles = JSON.parse(localStorage.getItem("aimarkaz_business_profiles") || "[]");
    const chatbots = JSON.parse(localStorage.getItem("aimarkaz_chatbots") || "[]");

    // 2. Append records
    const emailToUse = paymentForm.billingEmail;
    const nameToUse = paymentForm.cardholderName;

    // Users
    if (!users.some((u: any) => u.email === emailToUse)) {
      users.push({
        userId: ids.userId,
        name: nameToUse,
        email: emailToUse,
        role: "user"
      });
      localStorage.setItem("aimarkaz_users", JSON.stringify(users));
    }

    // Payments
    payments.push({
      paymentId: ids.paymentId,
      userId: ids.userId,
      botPackageId: bot.id,
      amount: bot.price,
      paymentStatus: "Successful",
      cardholder: nameToUse,
      cardNumberLast4: paymentForm.cardNumber.slice(-4),
      timestamp: new Date().toLocaleString()
    });
    localStorage.setItem("aimarkaz_payments", JSON.stringify(payments));

    // Orders
    orders.push({
      orderId: ids.orderId,
      userId: ids.userId,
      customerName: nameToUse,
      customerEmail: emailToUse,
      botPackage: bot.name,
      amount: bot.price,
      orderStatus: "Completed",
      trainingStatus: "Ready",
      purchaseDate: new Date().toLocaleDateString(),
      timestamp: new Date().toLocaleString()
    });
    localStorage.setItem("aimarkaz_orders", JSON.stringify(orders));

    // Business Profiles
    profiles.push({
      orderId: ids.orderId,
      businessName: bizForm.businessName,
      industry: bizForm.industryType,
      description: bizForm.businessDescription,
      website: bizForm.websiteUrl,
      contactEmail: bizForm.contactEmail,
      phone: bizForm.phoneNumber,
      products: bizForm.productsInfo,
      faqs: bizForm.faqs,
      hours: bizForm.businessHours,
      pricing: bizForm.pricingInfo,
      policies: bizForm.companyPolicies,
      instructions: bizForm.additionalInstructions
    });
    localStorage.setItem("aimarkaz_business_profiles", JSON.stringify(profiles));

    // Chatbots
    chatbots.push({
      chatbotId: ids.chatbotId,
      ownerId: ids.userId,
      ownerEmail: emailToUse,
      botName: bizForm.botName,
      welcomeMessage: bizForm.welcomeMessage,
      brandColor: bizForm.brandColor,
      trainingStatus: "Ready",
      deploymentStatus: "Approved"
    });
    localStorage.setItem("aimarkaz_chatbots", JSON.stringify(chatbots));

    // Notify also classic general aimarkaz_requests for admin audit unified list (optional fallback)
    const requests = JSON.parse(localStorage.getItem("aimarkaz_requests") || "[]");
    requests.unshift({
      id: ids.orderId,
      timestamp: new Date().toLocaleString(),
      fullName: nameToUse,
      email: emailToUse,
      companyName: bizForm.businessName,
      category: bizForm.industryType,
      platform: "Website Widget",
      type: "industry-inquiry",
      description: `Automated instant setup order. Bot Name: '${bizForm.botName}'. Business Description: '${bizForm.businessDescription}'`,
      plan: `Ready-made Flat (${bot.name})`,
      status: "Approved",
      adminNotes: "Automated Bot trained successfully. Setup guide delivered to client."
    });
    localStorage.setItem("aimarkaz_requests", JSON.stringify(requests));
  };

  // Dynamic Chat Simulator client logic
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const query = userInput.trim();
    setChatMessages(prev => [...prev, { sender: "user", text: query }]);
    setUserInput("");

    // Simple clever parsing of user's form data for dynamic responses!
    setTimeout(() => {
      const lower = query.toLowerCase();
      let reply = "";

      if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
        reply = `Hello! I am your custom trained chatbot, ${bizForm.botName}. How can I support ${bizForm.businessName} clients today?`;
      } else if (lower.includes("hour") || lower.includes("when are you open") || lower.includes("time")) {
        reply = `Our official hours are listed as: ${bizForm.businessHours}. Let me know if you would like to book a slot!`;
      } else if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost") || lower.includes("how much")) {
        reply = bizForm.pricingInfo 
          ? `Regarding pricing: ${bizForm.pricingInfo}`
          : `We carry top options. Standard information: ${bizForm.productsInfo || "Please consult support for specific values."}`;
      } else if (lower.includes("product") || lower.includes("service") || lower.includes("what do you buy") || lower.includes("offer")) {
        reply = bizForm.productsInfo
          ? `We offer beautiful items! Here is our details catalog: ${bizForm.productsInfo}`
          : `We specialize in ${bizForm.businessDescription}. What specific service are you looking for?`;
      } else if (lower.includes("policy") || lower.includes("refund") || lower.includes("return")) {
        reply = `Our current business policies: ${bizForm.companyPolicies}`;
      } else if (lower.includes("website") || lower.includes("link") || lower.includes("web")) {
        reply = `You can browse our operations live or get additional metrics directly at our official web page: ${bizForm.websiteUrl || "laurabistroseattle.com"}`;
      } else {
        // Simple search in FAQs
        const qaPairs = bizForm.faqs.split("\n\n");
        let foundMatch = "";
        for (const pair of qaPairs) {
          const lines = pair.split("\n");
          if (lines.length >= 2) {
            const questionText = lines[0].toLowerCase();
            const answerText = lines[1];
            // If the query matches keywords in question
            const keywords = lower.split(" ");
            const hasCommonWord = keywords.some(w => w.length > 3 && questionText.includes(w));
            if (hasCommonWord) {
              foundMatch = answerText;
              break;
            }
          }
        }

        if (foundMatch) {
          reply = foundMatch;
        } else {
          reply = `That is an excellent inquiry! Based on ${bizForm.businessName} setup parameters: "${bizForm.businessDescription}", our staff can assist with specifics. You can reach out directly via our verified email ${bizForm.contactEmail}.`;
        }
      }

      setChatMessages(prev => [...prev, { sender: "bot", text: reply }]);
    }, 700);
  };

  const widgetCodeString = `<!-- AIMarkaz Turnkey Chatbot Embed Code -->
<script src="https://aimarkaz.com/widgets/engine.js" defer></script>
<script>
  window.AIMarkaz = window.AIMarkaz || [];
  AIMarkaz.push({
    botId: "${ids.chatbotId}",
    themeColor: "${bizForm.brandColor}",
    welcomeMessage: "${bizForm.welcomeMessage.replace(/"/g, '\\"')}"
  });
</script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(widgetCodeString);
    setEmbedCopied(true);
    triggerToast("Copied!", "Widget embed code copied securely to clipboard.");
    setTimeout(() => setEmbedCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-300">
      
      {/* Top Breadcrumb Header navigation bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-6 mb-8 gap-4">
        <div className="flex items-center gap-3">
          <button 
            type="button"
            onClick={onBack}
            className="p-2 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-full text-neutral-400 hover:text-white transition-all cursor-pointer"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#06b6d4] uppercase block select-none">READY-TO-USE DEPLOYMENT</span>
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Deploying {bot.name}
              <span className="text-xs bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-2 py-0.5 rounded-full font-mono">PKR {bot.price}/mo</span>
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2 select-none md:justify-end text-neutral-500 font-mono text-[10px]">
          <span className={`px-2 py-1 rounded ${stage === "payment" ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold" : "text-neutral-500"}`}>1. SECURE CHECKOUT</span>
          <ChevronRight size={10} />
          <span className={`px-2 py-1 rounded ${stage === "business_form" ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold" : "text-neutral-500"}`}>2. PROFILE CONFIG</span>
          <ChevronRight size={10} />
          <span className={`px-2 py-1 rounded ${stage === "training" ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold" : "text-neutral-500"}`}>3. MACHINE TRAINING</span>
          <ChevronRight size={10} />
          <span className={`px-2 py-1 rounded ${stage === "delivery" ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold" : "text-neutral-500"}`}>4. INSTANT DELIVERY</span>
        </div>
      </div>

      {/* STAGE 1: PAYMENT FORM CONTAINER */}
      {stage === "payment" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Holographic interactive card representation */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-r from-neutral-900 via-neutral-950 to-[#0e172a] text-white relative shadow-2xl overflow-hidden aspect-[1.58/1] flex flex-col justify-between">
              {/* Card glossy highlights */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-purple-500/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#a855f7] block select-none uppercase">AIMarkaz Ledger</span>
                  <span className="text-xs text-neutral-400 select-none block">Express Terminal</span>
                </div>
                <div className="text-cyan-400">
                  <CreditCard className="animate-pulse" size={24} />
                </div>
              </div>

              {/* Hologram card chip block */}
              <div className="w-10 h-7 rounded bg-amber-500/20 border border-amber-500/40 relative overflow-hidden select-none">
                <div className="absolute top-0 left-2 w-[1px] h-full bg-amber-500/20" />
                <div className="absolute top-0 left-5 w-[1px] h-full bg-amber-500/20" />
                <div className="absolute top-3 left-0 w-full h-[1px] bg-amber-500/20" />
              </div>

              <div>
                <span className="font-mono text-base tracking-[0.2em] text-cyan-200 block drop-shadow-md select-all">
                  {paymentForm.cardNumber || "•••• •••• •••• ••••"}
                </span>
                
                <div className="flex justify-between items-center mt-4">
                  <div>
                    <span className="text-[8px] uppercase font-mono text-neutral-500 block">CARDHOLDER NAME</span>
                    <span className="text-xs tracking-wider uppercase font-mono text-white truncate max-w-[150px] block font-bold">
                      {paymentForm.cardholderName || "MEMBER ID"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[8px] uppercase font-mono text-neutral-500 block">EXPIRES</span>
                    <span className="text-xs font-mono text-white font-bold block">{paymentForm.expiryDate || "MM/YY"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price lock detail warning indicator */}
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-neutral-400 space-y-2 text-xs">
              <span className="font-bold text-white block uppercase text-[10px] tracking-wide">Autonomous Subscription Lock</span>
              <p className="leading-relaxed">
                You are purchasing the <strong className="text-white font-semibold">{bot.name}</strong> blueprint setup package. No external gateways will be queried in this simulation.
              </p>
              <div className="flex justify-between text-white font-bold font-mono border-t border-white/5 pt-2 mt-2">
                <span>Charge Amount:</span>
                <span className="text-cyan-400">PKR {bot.price}.00 / month</span>
              </div>
            </div>
          </div>

          {/* Form input details */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmitPayment} className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                <div className="space-y-1 select-none">
                  <h3 className="text-lg font-bold text-white tracking-tight">Express Ledger Settlement</h3>
                  <p className="text-xs text-neutral-400">Fill in card parameters to complete the simulated checkout and unlock training gates.</p>
                </div>
                <button
                  type="button"
                  onClick={handlePrefillSandboxDetails}
                  className="px-3.5 py-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 hover:text-white text-[11px] font-mono tracking-wider uppercase font-bold flex items-center justify-center gap-1.5 transition-all select-none self-start sm:self-auto cursor-pointer"
                >
                  <Sparkles size={12} className="text-cyan-400 animate-pulse" />
                  Auto-Fill Test Card
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Billing Email */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="billingEmail" className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">Billing Email Address</label>
                  <input
                    id="billingEmail"
                    type="email"
                    required
                    placeholder="muneeb.ghulamhussain1@gmail.com"
                    value={paymentForm.billingEmail}
                    onChange={(e) => setPaymentForm({ ...paymentForm, billingEmail: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 placeholder-neutral-600 outline-none focus:border-cyan-400 focus:bg-black/60 text-xs transition-all"
                  />
                </div>

                {/* Cardholder Name */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="cardholderName" className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">Cardholder Holder Name</label>
                  <input
                    id="cardholderName"
                    type="text"
                    required
                    placeholder="Muneeb Ghulam Hussain"
                    value={paymentForm.cardholderName}
                    onChange={(e) => setPaymentForm({ ...paymentForm, cardholderName: e.target.value })}
                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 placeholder-neutral-600 outline-none focus:border-cyan-400 focus:bg-black/60 text-xs transition-all"
                  />
                </div>

                {/* Card Number */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="cardNumber" className="text-[10px] font-mono uppercase tracking-widest text-[#a855f7] font-bold">Credit Card Serial</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-neutral-500 pointer-events-none">
                      <CreditCard size={14} className="text-neutral-500" />
                    </span>
                    <input
                      id="cardNumber"
                      type="text"
                      required
                      placeholder="4000 1234 5678 9010"
                      value={paymentForm.cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full bg-black/40 border border-white/10 text-white rounded-xl pl-10 pr-4 py-3 placeholder-neutral-600 outline-none focus:border-[#a855f7] focus:bg-black/60 text-xs transition-all tracking-wider font-mono"
                    />
                  </div>
                </div>

                {/* Expiry Date */}
                <div className="space-y-1.5">
                  <label htmlFor="expiryDate" className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">Expiration Date</label>
                  <input
                    id="expiryDate"
                    type="text"
                    required
                    placeholder="MM/YY"
                    value={paymentForm.expiryDate}
                    onChange={handleExpiryDateChange}
                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 placeholder-neutral-600 outline-none focus:border-cyan-400 focus:bg-black/60 text-xs text-center transition-all font-mono"
                  />
                </div>

                {/* CVV */}
                <div className="space-y-1.5">
                  <label htmlFor="cvv" className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold">CVV Security</label>
                  <input
                    id="cvv"
                    type="password"
                    required
                    placeholder="•••"
                    value={paymentForm.cvv}
                    onChange={handleCvvChange}
                    className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 placeholder-neutral-600 outline-none focus:border-cyan-400 focus:bg-black/60 text-xs text-center transition-all font-mono"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <button
                type="submit"
                disabled={paymentLoading || paymentSuccess}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-600 text-black hover:text-white font-mono font-bold uppercase tracking-wider text-xs transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] select-none flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {paymentLoading ? (
                  <>
                    <RefreshCw className="animate-spin" size={14} />
                    Validating Secure Ledger Assets...
                  </>
                ) : paymentSuccess ? (
                  <>
                    <ShieldCheck className="animate-bounce" size={14} />
                    Terminal Cleared Successfully!
                  </>
                ) : (
                  <>
                    <Lock size={12} />
                    Charge &amp; Configure Chatbot (${bot.price}.00)
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* STAGE 2: BUSINESS CONFIGURATION FORM */}
      {stage === "business_form" && (
        <form onSubmit={triggerTraining} className="space-y-8">
          
          <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="border-b border-white/5 pb-4 mb-6 select-none">
              <span className="text-[10px] font-mono tracking-wider text-[#a855f7] bg-purple-950/20 border border-purple-500/35 px-2 py-1 rounded uppercase font-bold">
                SETUP FORM 01
              </span>
              <h3 className="text-xl font-bold text-white mt-3 tracking-tight flex items-center gap-2">
                <Building2 className="text-cyan-400" size={18} />
                Corporate Business Identity
              </h3>
              <p className="text-xs text-neutral-400 mt-1">Provide background information of your physical and virtual enterprise so our AI adjusts its core personality parameters.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Business Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Business Brand Name</label>
                <input
                  type="text"
                  required
                  placeholder="L'Aura Bistro"
                  value={bizForm.businessName}
                  onChange={(e) => setBizForm({ ...bizForm, businessName: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Industry Type */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Industry Focus Category</label>
                <select
                  value={bizForm.industryType}
                  onChange={(e) => setBizForm({ ...bizForm, industryType: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs appearance-none cursor-pointer"
                >
                  <option value="Restaurant & Food">Restaurant &amp; Food</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="E-Commerce">E-Commerce</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Freelancing & Services">Freelancing &amp; Services</option>
                </select>
              </div>

              {/* Contact Email */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Public Contact E-Mail</label>
                <input
                  type="email"
                  required
                  placeholder="support@laurabistro.com"
                  value={bizForm.contactEmail}
                  onChange={(e) => setBizForm({ ...bizForm, contactEmail: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Public Phone Coordinates</label>
                <input
                  type="text"
                  placeholder="+1 (206) 555-0149"
                  value={bizForm.phoneNumber}
                  onChange={(e) => setBizForm({ ...bizForm, phoneNumber: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Website Url */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Website URL (Optional)</label>
                <input
                  type="text"
                  placeholder="www.laurabistroseattle.com"
                  value={bizForm.websiteUrl}
                  onChange={(e) => setBizForm({ ...bizForm, websiteUrl: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Business Description */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Business Summary &amp; Operations</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe your business, main items, target clients, and key message highlights..."
                  value={bizForm.businessDescription}
                  onChange={(e) => setBizForm({ ...bizForm, businessDescription: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl p-4 outline-none focus:border-cyan-400 text-xs resize-none"
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="border-b border-white/5 pb-4 mb-6 select-none">
              <span className="text-[10px] font-mono tracking-wider text-emerald-400 bg-emerald-950/20 border border-emerald-500/35 px-2 py-1 rounded uppercase font-bold">
                SETUP FORM 02
              </span>
              <h3 className="text-xl font-bold text-white mt-3 tracking-tight flex items-center gap-2">
                <FileText className="text-emerald-400" size={18} />
                AI Knowledge Base Repository
              </h3>
              <p className="text-xs text-neutral-400 mt-1">These details construct the static context directories processed to train matching chatbot models directly.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Products/Services */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Products, Services &amp; Catalog Items</label>
                <textarea
                  rows={3}
                  placeholder="Insert pricing catalog packages or list primary service offerings so the bot can cite options correctly..."
                  value={bizForm.productsInfo}
                  onChange={(e) => setBizForm({ ...bizForm, productsInfo: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl p-4 outline-none focus:border-cyan-400 text-xs resize-none"
                />
              </div>

              {/* FAQ */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Frequently Asked Questions (Q&amp;A Format)</label>
                <textarea
                  rows={4}
                  placeholder="Q: What is your refund window?&#10;A: 14 days risk-free courier pickup inside box."
                  value={bizForm.faqs}
                  onChange={(e) => setBizForm({ ...bizForm, faqs: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl p-4 outline-none focus:border-cyan-400 text-xs font-mono resize-none"
                />
              </div>

              {/* Hours */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Operational Business Hours</label>
                <input
                  type="text"
                  value={bizForm.businessHours}
                  onChange={(e) => setBizForm({ ...bizForm, businessHours: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Pricing Info */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Pricing Policies Summary</label>
                <input
                  type="text"
                  placeholder="All quotes are bespoke. Delivery included over $150."
                  value={bizForm.pricingInfo}
                  onChange={(e) => setBizForm({ ...bizForm, pricingInfo: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Policies */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Company Safeguards &amp; Return Policies</label>
                <textarea
                  rows={2}
                  value={bizForm.companyPolicies}
                  onChange={(e) => setBizForm({ ...bizForm, companyPolicies: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl p-4 outline-none focus:border-cyan-400 text-xs resize-none"
                />
              </div>

              {/* Additional Instructions */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block font-bold">Custom Directives &amp; Tone Restrictions (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="E.g., Be highly energetic. Speak in Parisian luxury tone. Do not discuss competitor brands."
                  value={bizForm.additionalInstructions}
                  onChange={(e) => setBizForm({ ...bizForm, additionalInstructions: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl p-4 outline-none focus:border-cyan-400 text-xs resize-none animate-in duration-300"
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="border-b border-white/5 pb-4 mb-6 select-none">
              <span className="text-[10px] font-mono tracking-wider text-cyan-400 bg-cyan-950/20 border border-cyan-500/35 px-2 py-1 rounded uppercase font-bold">
                SETUP FORM 03
              </span>
              <h3 className="text-xl font-bold text-white mt-3 tracking-tight flex items-center gap-2">
                <Palette className="text-cyan-400" size={18} />
                Chatbot Persona &amp; Rendering Layout
              </h3>
              <p className="text-xs text-neutral-400 mt-1">Detail the custom name, welcoming triggers, and theme colors which directly apply on client chat feeds.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bot Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Chatbot System Label Name</label>
                <input
                  type="text"
                  required
                  placeholder="BistroBot"
                  value={bizForm.botName}
                  onChange={(e) => setBizForm({ ...bizForm, botName: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>

              {/* Brand Color selection */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">Brand Layout Solid Paint Accent</label>
                <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5">
                  <input
                    type="color"
                    value={bizForm.brandColor}
                    onChange={(e) => setBizForm({ ...bizForm, brandColor: e.target.value })}
                    className="w-10 h-8 rounded border border-white/10 bg-transparent outline-none cursor-pointer"
                  />
                  <span className="text-xs text-slate-300 font-mono select-all font-bold uppercase">{bizForm.brandColor}</span>
                </div>
              </div>

              {/* Welcome Message */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold block">First Welcoming Greeting Bubble</label>
                <input
                  type="text"
                  required
                  value={bizForm.welcomeMessage}
                  onChange={(e) => setBizForm({ ...bizForm, welcomeMessage: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 text-white rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-xs"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-8 py-4 rounded-xl bg-cyan-400 text-black hover:text-white hover:bg-cyan-500 font-mono font-bold tracking-widest text-xs uppercase shadow-[0_0_20px_rgba(34,211,238,0.25)] flex items-center justify-center gap-2 cursor-pointer relative group transition-all"
            >
              Train Your Bot &rarr;
              <Cpu size={14} className="text-black group-hover:text-white animate-spin duration-3000" />
            </button>
          </div>
        </form>
      )}

      {/* STAGE 3: TRAINING SIMULATOR PROGRESS */}
      {stage === "training" && (
        <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-2xl space-y-8 select-none">
          
          <div className="text-center space-y-3">
            <Cpu size={40} className="mx-auto text-cyan-400 animate-spin duration-4000" />
            <h3 className="text-xl font-bold tracking-tight text-white block">Autonomous AI Vector Training Mode</h3>
            <p className="text-xs text-neutral-400 max-w-lg mx-auto">Your chatbot is digesting business configurations, indexing rules, and training custom model prompts in real time. Please wait...</p>
          </div>

          {/* Progress bar container */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-neutral-500">OPTIMIZING VECTOR TOKENS</span>
              <span className="text-cyan-400 font-bold">{trainingProgress}% Complete</span>
            </div>
            <div className="w-full bg-neutral-900 rounded-full h-2.5 overflow-hidden border border-white/5">
              <div 
                className="bg-gradient-to-r from-cyan-400 via-[#a855f7] to-indigo-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${trainingProgress}%` }}
              />
            </div>
          </div>

          {/* Core system outputs display */}
          <div className="bg-black border border-white/5 rounded-xl p-5 font-mono text-[10px] leading-relaxed text-neutral-400 h-48 overflow-y-auto space-y-1.5 scrollbar-thin">
            <span className="text-[9px] text-[#a855f7] block mb-2 select-none uppercase font-bold tracking-widest">&gt;&gt; SYSTEM OPERATION CONSOLE OUT:</span>
            {trainingLogs.map((logStr, index) => (
              <div key={index} className="flex gap-2.5">
                <span className="text-neutral-600 shrink-0">[{1000 + index * 10}]</span>
                <span className={index === trainingLogs.length - 1 ? "text-cyan-400 font-semibold animate-pulse" : "text-neutral-300"}>
                  {logStr}
                </span>
              </div>
            ))}
          </div>

          {/* Proceed button enabled once 100% */}
          {trainingProgress === 100 && (
            <div className="flex justify-center pt-4 animate-bounce">
              <button
                type="button"
                onClick={() => setStage("delivery")}
                className="px-8 py-3 bg-gradient-to-r from-emerald-400 to-indigo-600 text-black hover:text-white font-mono font-bold tracking-wider uppercase text-xs rounded-xl shadow-lg cursor-pointer"
              >
                Access Your Active Bot &rarr;
              </button>
            </div>
          )}
        </div>
      )}

      {/* STAGE 4: TURNKEY CHATBOT DELIVERY & SANDBOX INTERACTIVE PLAYGROUND */}
      {stage === "delivery" && (
        <div className="space-y-8 animate-in fade-in duration-500">
          
          {/* Main Success Greeting Box */}
          <div className="p-6 sm:p-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/10 text-center space-y-3 relative select-none">
            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-bl-lg" />
            
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2 select-none">
              <ShieldCheck className="animate-bounce" size={24} />
            </div>

            <h3 className="text-2xl font-black tracking-tight text-white">Congratulations! Your Chatbot is fully active.</h3>
            <p className="text-xs text-emerald-300 max-w-xl mx-auto">
              The training and deployment phases for turnkey AI agent <strong>{bizForm.botName}</strong> have been successfully processed in under 5 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Sandbox Interactive chat emulator panel */}
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col justify-between h-[450px]">
              
              {/* Emulator Top Header details */}
              <div className="p-4 border-b border-white/5 bg-[#020308]/60 flex items-center justify-between rounded-t-2xl">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">{bizForm.botName}</span>
                    <span className="text-[8px] font-mono tracking-widest text-[#a855f7] uppercase block select-none">AI SANDBOX INSTANCE</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] bg-cyan-950 text-cyan-400 px-1.5 py-0.5 rounded font-mono select-none uppercase font-bold">
                    {bizForm.industryType}
                  </span>
                </div>
              </div>

              {/* Chat Message Lists body */}
              <div className="flex-grow p-4 space-y-3.5 overflow-y-auto h-72 scrollbar-thin text-xs">
                {chatMessages.map((msg, index) => {
                  const isBot = msg.sender === "bot";
                  return (
                    <div 
                      key={index}
                      className={`flex flex-col gap-1 max-w-[85%] ${isBot ? "self-start items-start text-left" : "self-end items-end ml-auto text-right"}`}
                    >
                      <span className="text-[8px] font-mono text-neutral-500 uppercase select-none">{isBot ? bizForm.botName : "You"}</span>
                      <div className={`p-3 rounded-2xl leading-relaxed text-slate-200 border ${
                        isBot 
                          ? "bg-neutral-950 border-white/5 rounded-tl-none" 
                          : "bg-cyan-950/20 border-cyan-500/20 rounded-tr-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input form bottom */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-white/5 bg-black/40 rounded-b-2xl flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about pricing, hours, or products..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  className="flex-grow bg-black border border-white/10 text-white rounded-lg px-3 py-2 text-xs outline-none focus:border-cyan-400 placeholder-neutral-600"
                />
                <button
                  type="submit"
                  className="p-2 bg-cyan-400 hover:bg-cyan-500 text-black rounded-lg transition-colors shrink-0 flex items-center justify-center cursor-pointer"
                >
                  <Send size={12} />
                </button>
              </form>
            </div>

            {/* Right Embed Code box & Turnkey guide delivery panel */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Copy Script code snippet */}
              <div className="p-6 rounded-2xl border border-white/10 bg-[#020308]/40 space-y-4">
                <div className="flex justify-between items-center select-none">
                  <div className="flex items-center gap-2">
                    <Cpu size={15} className="text-[#a855f7]" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">Turnkey Embed Embed</span>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-mono font-bold tracking-wide text-cyan-400 transition-all cursor-pointer"
                  >
                    {embedCopied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    {embedCopied ? "COPIED" : "COPY CODE"}
                  </button>
                </div>

                <div className="relative font-mono text-[10px] bg-black rounded-xl p-4 border border-white/5 text-neutral-400 h-32 overflow-y-auto select-all leading-relaxed">
                  <pre>{widgetCodeString}</pre>
                </div>
              </div>

              {/* Installation Guide Cards tabs */}
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl space-y-4">
                <h4 className="text-base font-bold text-white tracking-wider border-b border-white/5 pb-2 select-none uppercase text-[11px]">
                  Easy Non-Technical Setup Guide
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
                  
                  {/* Option 1 */}
                  <div className="p-4 rounded-xl border border-white/5 bg-neutral-950/60 leading-relaxed space-y-2">
                    <span className="text-[9px] font-mono font-bold text-cyan-400 block uppercase tracking-wider">Option 01: Website Owners</span>
                    <p className="text-[10px] text-neutral-400">
                      Copy the custom snippet above, paste it right before the closing <code className="text-cyan-300 font-mono text-[9px] bg-neutral-900 border border-white/5 px-1 py-0.5 rounded">&lt;/body&gt;</code> tag inside your CMS or HTML document, and refresh.
                    </p>
                  </div>

                  {/* Option 2 */}
                  <div className="p-4 rounded-xl border border-white/5 bg-neutral-950/60 leading-relaxed space-y-2">
                    <span className="text-[9px] font-mono font-bold text-cyan-400 block uppercase tracking-wider">Option 02: Developers</span>
                    <p className="text-[10px] text-neutral-400">
                      Simply forward the installation script snippet and unique configuration metadata token credentials directly to your developer. Insertion takes under 5 minutes.
                    </p>
                  </div>

                  {/* Option 3 */}
                  <div className="p-4 rounded-xl border border-white/5 bg-neutral-950/60 leading-relaxed space-y-2">
                    <span className="text-[9px] font-mono font-bold text-cyan-400 block uppercase tracking-wider">Option 03: Support Handoff</span>
                    <p className="text-[10px] text-neutral-400">
                      If you carry no programming or administrative context, trigger support directly. Our engineering team handles complete manual integration completely free.
                    </p>
                  </div>

                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center bg-[#020308]/60 p-4 border border-white/5 rounded-xl gap-3">
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span className="text-[10px] font-mono text-neutral-400">Trained Chatbot Instance ID:</span>
                    <span className="text-xs font-mono text-white font-bold select-all uppercase">#{ids.chatbotId}</span>
                  </div>
                  <button 
                    onClick={() => {
                      onCompleteOrder();
                      triggerToast("Dossier Saved!", "Trained bot configuration recorded inside client dashboard successfully.");
                    }}
                    className="px-6 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-500 text-black hover:text-white font-mono font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer select-none"
                  >
                    Finish Setup &amp; Exit &rarr;
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
