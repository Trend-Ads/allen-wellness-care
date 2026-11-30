"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Sparkles,
  Clock,
  Star,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  Calendar,
  Flame,
  Droplets,
  Flower2,
  ShieldCheck,
  Compass,
  MessageSquare,
  ArrowUpRight,
  Send,
  X,
  Sparkle,
  Leaf,
  Heart
} from "lucide-react";

interface ServiceItem {
  id: string;
  category: "Massages" | "Facials" | "Aromatherapy" | "Holistic";
  title: string;
  price: string;
  duration: string;
  rating: string;
  desc: string;
  tags: string[];
  image: string;
  highlight: string;
}

const SPA_SERVICES: ServiceItem[] = [
  {
    id: "deep-tissue",
    category: "Massages",
    title: "Deep Tissue Muscle Release",
    price: "$140",
    duration: "60 / 90 Min",
    rating: "4.96",
    desc: "Targeted myofascial manipulation and warm arnica oils to melt away chronic neck, shoulder, and back tension.",
    tags: ["Arnica Oil", "Trigger Point", "Deep Relief"],
    image: "/retreat/massage.webp",
    highlight: "Most Popular",
  },
  {
    id: "botanical-facial",
    category: "Facials",
    title: "Luminous Botanical Facial",
    price: "$115",
    duration: "50 Min",
    rating: "4.94",
    desc: "Double botanical enzyme exfoliation, cold-pressed rosehip hydration, and chilled jade stone lymphatic drainage.",
    tags: ["Jade Roller", "Hydration", "Natural Glow"],
    image: "/retreat/facial.webp",
    highlight: "Guest Favorite",
  },
  {
    id: "ayurvedic-aroma",
    category: "Aromatherapy",
    title: "Ayurvedic Aromatherapy Ritual",
    price: "$130",
    duration: "75 Min",
    rating: "4.98",
    desc: "Warm custom-blended sandalwood and wild vetiver essences paired with slow, rhythmic meridian acupressure.",
    tags: ["Vetiver & Sandalwood", "Marma Points", "Deep Calm"],
    image: "/retreat/aroma.webp",
    highlight: "Pure Relaxation",
  },
  {
    id: "volcanic-hotstone",
    category: "Massages",
    title: "Volcanic Basalt Stone Therapy",
    price: "$160",
    duration: "90 Min",
    rating: "4.97",
    desc: "Polished volcanic basalt stones heated to 125°F glide over muscle lines, dissipating stress and revitalizing circulation.",
    tags: ["Basalt River Stones", "Heat Therapy", "Warm Cedar"],
    image: "/retreat/0.webp",
    highlight: "Signature Luxury",
  },
  {
    id: "herbal-steam",
    category: "Holistic",
    title: "Herbal Steam & Mineral Polish",
    price: "$125",
    duration: "60 Min",
    rating: "4.92",
    desc: "Wild lemongrass sea salt full-body polish followed by a private aromatic eucalyptus mist chamber session.",
    tags: ["Eucalyptus Mist", "Mineral Salts", "Detox"],
    image: "/retreat/1.webp",
    highlight: "Revitalizing",
  },
  {
    id: "sound-bath",
    category: "Holistic",
    title: "Sound Bath & Energy Balance",
    price: "$95",
    duration: "45 Min",
    rating: "4.95",
    desc: "Resonant Tibetan singing bowl frequencies and botanical incense guiding the nervous system into restorative theta waves.",
    tags: ["Tibetan Bowls", "Chakra Harmony", "Meditation"],
    image: "/retreat/2.webp",
    highlight: "Mindful Peace",
  },
];

interface ChatMessage {
  id: string;
  sender: "concierge" | "guest";
  text: string;
  badge?: string;
  time: string;
}

const PRESET_QUESTIONS = [
  {
    id: "tension",
    question: "Which ritual is best for stubborn back & shoulder pain?",
    reply: "We highly recommend our Deep Tissue Muscle Release or Volcanic Basalt Stone Therapy. Both deeply release fascia and improve circulation with therapeutic arnica.",
    badge: "Recommended: Deep Tissue ($140)",
  },
  {
    id: "facials",
    question: "Are your facial treatments safe for ultra-sensitive skin?",
    reply: "Absolutely! Our Luminous Botanical Facial uses 100% certified organic cold-pressed rosehip and chamomile serums with zero artificial fragrances or harsh retinoids.",
    badge: "100% Organic & Hypoallergenic",
  },
  {
    id: "couples",
    question: "Can we reserve a private suite for a couple's session?",
    reply: "Yes, our Garden Sanctuary Suite is designed for two. It includes private rain showers, warm herbal foot soaks, and artisanal botanical tea service.",
    badge: "Private Suite Available",
  },
];

const PRESS_LOGOS = [
  { name: "VOGUE", sub: "WELLNESS & SPA" },
  { name: "CONDÉ NAST", sub: "TRAVELER LUXURY" },
  { name: "ELLE", sub: "HOLISTIC BEAUTY" },
  { name: "HARPER'S", sub: "BAZAAR SANCTUARY" },
  { name: "TATLER", sub: "SPA GUIDE 2026" },
  { name: "ARCHITECTURAL", sub: "DIGEST RETREATS" },
];

export function InteractiveAppSection() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  // In-phone Booking Modal / Drawer state
  const [bookingService, setBookingService] = useState<ServiceItem | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("02:30 PM");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // In-phone Interactive Concierge Chat
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "initial",
      sender: "concierge",
      text: "Namaste. I'm Elena, your Allen Sanctuary concierge. How may we craft your healing journey today?",
      time: "9:41 AM",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const phoneScrollRef = useRef<HTMLDivElement>(null);
  const interactionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Soothing Web Audio API synthesizer for serene chime
  const playSpaChime = (type: "soft" | "confirm") => {
    if (!soundEnabled) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "soft") {
        // Soothing acoustic chime tone (528 Hz - Love frequency / relaxation)
        osc.type = "sine";
        osc.frequency.setValueAtTime(528, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.35);
      } else {
        // Double harmony bell for booking confirmation
        osc.type = "triangle";
        osc.frequency.setValueAtTime(659.25, ctx.currentTime);
        osc.frequency.setValueAtTime(987.77, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.09, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.45);
      }
    } catch {
      // AudioContext unavailable on client
    }
  };

  // Auto-cycle through services every 3.5 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveServiceIdx((prev) => (prev + 1) % SPA_SERVICES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Handle user interaction timeout
  const handleUserInteraction = () => {
    setIsInteracting(true);
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }
    interactionTimeoutRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 4000);
  };

  // Continuous auto-scroll loop for mobile feed
  useEffect(() => {
    if (!isAutoScrolling || isInteracting) return;
    const el = phoneScrollRef.current;
    if (!el) return;

    let animId: number;
    let lastTime = performance.now();
    let isResetting = false;

    const step = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isResetting && el) {
        el.scrollTop += delta * 0.024;
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (el.scrollTop >= maxScroll - 4) {
          isResetting = true;
          setTimeout(() => {
            if (el) {
              el.scrollTo({ top: 0, behavior: "smooth" });
              setTimeout(() => {
                isResetting = false;
              }, 1200);
            }
          }, 2000);
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isAutoScrolling, isInteracting]);

  // Handle asking concierge question
  const handleAskQuestion = (qa: typeof PRESET_QUESTIONS[0]) => {
    playSpaChime("soft");
    const now = new Date();
    const timeStr = `${now.getHours() % 12 || 12}:${now.getMinutes().toString().padStart(2, "0")} ${
      now.getHours() >= 12 ? "PM" : "AM"
    }`;

    setChatMessages((prev) => [
      ...prev,
      {
        id: `guest-${Date.now()}`,
        sender: "guest",
        text: qa.question,
        time: timeStr,
      },
    ]);

    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      playSpaChime("soft");
      setChatMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "concierge",
          text: qa.reply,
          badge: qa.badge,
          time: timeStr,
        },
      ]);
    }, 650);
  };

  // Filtered services for the phone screen menu
  const filteredServices =
    categoryFilter === "All"
      ? SPA_SERVICES
      : SPA_SERVICES.filter((s) => s.category === categoryFilter);

  const activeService = SPA_SERVICES[activeServiceIdx];

  return (
    <section
      id="experience"
      className="spa-experience-section py-20 sm:py-28 relative overflow-hidden bg-[#f8f6f1] text-[#193826]"
    >
      {/* Subtle organic radial dots backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: "radial-gradient(rgba(25, 56, 38, 0.22) 1.2px, transparent 1.2px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 90%)",
        }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* ── Main Signature Container: Deep Forest Green Luxury Card ── */}
        <div
          className="rounded-[36px] sm:rounded-[48px] px-6 sm:px-10 lg:px-16 py-12 lg:py-20 relative shadow-[0_28px_70px_-15px_rgba(25,56,38,0.48)] border border-[#ffffff]/15 overflow-hidden text-white"
          style={{
            background: "linear-gradient(145deg, #193826 0%, #1e4630 45%, #132a1d 100%)",
          }}
        >
          {/* Subtle glowing ambient orb in background */}
          <div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, #3d7a55 0%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: "radial-gradient(circle, #aa824c 0%, transparent 70%)" }}
          />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 relative z-10">
            {/* ── Left Column: Editorial & Sanctuary Highlights ── */}
            <div className="w-full lg:w-[32%] text-white z-10 flex flex-col items-start">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[12px] font-medium text-emerald-200 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Digital Sanctuary & Concierge
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12] mb-5 text-white">
                Explore our holistic spa menu at your fingertips
              </h2>

              <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-8 max-w-md font-normal">
                Step inside our interactive mobile concierge. Explore handcrafted organic therapies, tailor aromatherapy essences, and reserve private garden suites with unhurried ease.
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2.5 bg-[#f8f6f1] text-[#193826] font-bold text-sm px-6 py-3.5 rounded-full shadow-lg hover:bg-white hover:scale-105 transition-all duration-300"
                >
                  <span>Book Your Ritual</span>
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-semibold text-sm px-5 py-3.5 rounded-full border border-white/30 transition-all duration-200"
                >
                  <span>View All Services</span>
                </a>
              </div>

              {/* Social Proof & Rating Badge */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-white/15 w-full">
                <div className="flex -space-x-2">
                  <div className="w-9 h-9 rounded-full border-2 border-emerald-900 bg-[#344b3c] flex items-center justify-center text-xs font-bold text-white shadow-sm overflow-hidden">
                    <Image src="/retreat/massage.webp" alt="Guest" width={36} height={36} className="object-cover" />
                  </div>
                  <div className="w-9 h-9 rounded-full border-2 border-emerald-900 bg-[#344b3c] flex items-center justify-center text-xs font-bold text-white shadow-sm overflow-hidden">
                    <Image src="/retreat/facial.webp" alt="Guest" width={36} height={36} className="object-cover" />
                  </div>
                  <div className="w-9 h-9 rounded-full border-2 border-emerald-900 bg-[#344b3c] flex items-center justify-center text-xs font-bold text-white shadow-sm overflow-hidden">
                    <Image src="/retreat/aroma.webp" alt="Guest" width={36} height={36} className="object-cover" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                    <span className="text-xs font-bold text-white ml-1">4.95 / 5</span>
                  </div>
                  <p className="text-[11.5px] text-white/70">Trusted by 1,200+ relaxed guests</p>
                </div>
              </div>
            </div>

            {/* ── Center Column: Interactive Mobile Phone Mockup ── */}
            <div className="w-full lg:w-[36%] flex justify-center z-20 shrink-0">
              <div
                className="w-[316px] xs:w-[328px] sm:w-[340px] h-[648px] min-h-[648px] max-h-[648px] shrink-0 rounded-[50px] p-[9px] shadow-[0_35px_90px_rgba(0,0,0,0.6)] relative flex flex-col select-none overflow-hidden mx-auto transition-transform duration-300 hover:scale-[1.01]"
                style={{
                  background: "linear-gradient(135deg, #181d19 0%, #0d120e 100%)",
                  border: "3.5px solid #36443a",
                  boxShadow: "0 28px 70px rgba(0,0,0,0.55), inset 0 0 0 1.5px rgba(255,255,255,0.12)",
                }}
              >
                {/* ── Phone Screen Inner Container ── */}
                <div className="w-full h-full min-h-[624px] max-h-[624px] bg-[#fbfaf7] rounded-[42px] overflow-hidden flex flex-col relative text-[#193826]">
                  {/* Status Bar & Dynamic Island */}
                  <div className="h-8 pt-2 px-6 pb-0 flex items-center justify-between text-[11px] font-semibold text-slate-800 z-30 bg-[#fbfaf7] shrink-0 border-b border-black/[0.03]">
                    <span>9:41</span>

                    {/* Interactive Dynamic Island */}
                    <div
                      onClick={() => {
                        setIslandExpanded((prev) => !prev);
                        playSpaChime("soft");
                      }}
                      className={`cursor-pointer bg-[#141b16] text-white rounded-full flex items-center justify-between px-2.5 transition-all duration-300 shadow-md ${
                        islandExpanded ? "w-52 h-7 ring-2 ring-emerald-500/40" : "w-24 h-[18px]"
                      }`}
                      title="Tap to toggle sanctuary audio & status"
                    >
                      {islandExpanded ? (
                        <div className="flex items-center justify-between w-full text-[9px] font-bold px-0.5">
                          <span className="text-emerald-300 flex items-center gap-1">
                            <Leaf size={10} className="text-emerald-400" /> Zen Rain & Flute
                          </span>
                          <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded-full">
                            Playing ♫
                          </span>
                        </div>
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <div className="w-2 h-2 rounded-full bg-[#1e2921] border border-slate-700/50" />
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px]">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L12 22l7.03-4.39C20.26 16.07 21 14.12 21 12c0-4.97-4.03-9-9-9z" />
                      </svg>
                      <svg className="w-3.5 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
                      </svg>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="h-11 px-3.5 py-1 flex items-center justify-between bg-[#fbfaf7] border-b border-[#193826]/10 shrink-0">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#193826] text-white flex items-center justify-center p-1 shadow-xs shrink-0">
                        <Image
                          src="/allen-lotus.png"
                          alt="Lotus"
                          width={18}
                          height={18}
                          className="invert brightness-200"
                        />
                      </div>
                      <div>
                        <p className="text-[9px] text-[#556353] leading-tight font-medium">Allen Wellness</p>
                        <p className="text-[11px] font-bold text-[#193826] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
                          Sanctuary Menu
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Audio Mute/Unmute Pill */}
                      <button
                        type="button"
                        onClick={() => {
                          setSoundEnabled((prev) => !prev);
                          playSpaChime("soft");
                        }}
                        className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                          soundEnabled
                            ? "bg-emerald-50 text-[#193826] border-emerald-200"
                            : "bg-slate-100 text-slate-400 border-slate-200"
                        }`}
                        title={soundEnabled ? "Sound: Enabled" : "Sound: Muted"}
                      >
                        {soundEnabled ? <Volume2 size={11} /> : <VolumeX size={11} />}
                      </button>

                      {/* Auto-scroll toggle */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsAutoScrolling((prev) => !prev);
                          setIsInteracting(false);
                          playSpaChime("soft");
                        }}
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-bold transition-all border cursor-pointer ${
                          isAutoScrolling && !isInteracting
                            ? "bg-emerald-100 text-[#193826] border-emerald-300"
                            : "bg-stone-100 text-stone-500 border-stone-200"
                        }`}
                        title={isAutoScrolling ? "Auto-Scroll: Active" : "Auto-Scroll: Paused"}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isAutoScrolling && !isInteracting ? "bg-emerald-600 animate-pulse" : "bg-stone-400"
                          }`}
                        />
                        <span>{isAutoScrolling && !isInteracting ? "Auto" : "Paused"}</span>
                      </button>
                    </div>
                  </div>

                  {/* ── Screen Body: Single Scrollable View ── */}
                  <div
                    ref={phoneScrollRef}
                    onWheel={handleUserInteraction}
                    onTouchStart={() => setIsInteracting(true)}
                    onTouchEnd={handleUserInteraction}
                    onMouseEnter={() => setIsInteracting(true)}
                    onMouseLeave={() => setIsInteracting(false)}
                    className="flex-1 h-[546px] min-h-[546px] max-h-[546px] overflow-y-auto px-3 pt-2.5 pb-8 space-y-3 overscroll-contain select-none [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-stone-300/80 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent"
                  >
                    {/* ── 1. SPOTLIGHT: FEATURED SPA SERVICE CAROUSEL ── */}
                    <div className="bg-white rounded-2xl p-2.5 border border-[#193826]/12 shadow-xs relative overflow-hidden">
                      {/* Auto display header with toggle */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                          <span className="text-[8.5px] font-bold tracking-wider text-[#193826] uppercase">
                            Signature Spotlight
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="text-[8.5px] font-semibold text-stone-400">
                            0{activeServiceIdx + 1} / 0{SPA_SERVICES.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsAutoPlaying((prev) => !prev);
                              playSpaChime("soft");
                            }}
                            className="w-5 h-5 rounded bg-stone-100 text-stone-600 hover:bg-stone-200 flex items-center justify-center transition-colors cursor-pointer"
                            title={isAutoPlaying ? "Pause auto-cycle" : "Play auto-cycle"}
                          >
                            {isAutoPlaying ? (
                              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                              </svg>
                            ) : (
                              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Featured Service Card */}
                      <div className="space-y-2">
                        {/* Visual Photo Banner */}
                        <div className="relative w-full h-28 rounded-xl overflow-hidden border border-stone-200 shadow-2xs group">
                          <Image
                            src={activeService.image}
                            alt={activeService.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="280px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                          <div className="absolute top-1.5 left-1.5 bg-[#193826]/85 backdrop-blur-md text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full">
                            {activeService.highlight}
                          </div>
                          <div className="absolute top-1.5 right-1.5 bg-black/60 backdrop-blur-md text-amber-300 text-[8px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <Star size={9} fill="currentColor" /> {activeService.rating}
                          </div>
                          <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-white">
                            <span className="text-[11px] font-bold drop-shadow-sm truncate">
                              {activeService.title}
                            </span>
                            <span className="text-[10px] font-black bg-white/20 backdrop-blur-md px-1.5 py-0.5 rounded text-white">
                              {activeService.price}
                            </span>
                          </div>
                        </div>

                        {/* Description and tags */}
                        <p className="text-[8.5px] text-stone-600 leading-snug line-clamp-2">
                          {activeService.desc}
                        </p>

                        <div className="flex flex-wrap gap-1">
                          {activeService.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[7px] bg-[#edf0e8] text-[#193826] px-1.5 py-0.5 rounded font-medium border border-[#193826]/10"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {/* Interactive Reserve action & arrows */}
                        <div className="flex items-center justify-between pt-1 border-t border-stone-100">
                          <button
                            type="button"
                            onClick={() => {
                              setBookingService(activeService);
                              setBookingConfirmed(false);
                              playSpaChime("soft");
                            }}
                            className="bg-[#193826] hover:bg-[#234d35] text-white text-[9px] font-bold px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer flex items-center gap-1"
                          >
                            <span>Reserve Ritual</span>
                            <ArrowUpRight size={11} />
                          </button>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveServiceIdx((prev) =>
                                  prev === 0 ? SPA_SERVICES.length - 1 : prev - 1
                                );
                                playSpaChime("soft");
                              }}
                              className="w-5 h-5 rounded bg-stone-100 text-stone-600 hover:bg-stone-200 flex items-center justify-center cursor-pointer"
                            >
                              <ChevronLeft size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveServiceIdx((prev) => (prev + 1) % SPA_SERVICES.length);
                                playSpaChime("soft");
                              }}
                              className="w-5 h-5 rounded bg-stone-100 text-stone-600 hover:bg-stone-200 flex items-center justify-center cursor-pointer"
                            >
                              <ChevronRight size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ── 2. QUICK SANCTUARY HIGHLIGHT METRICS ── */}
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="bg-white p-2 rounded-xl border border-stone-200/80 shadow-2xs text-center">
                        <span className="text-[11px] font-black text-[#193826] block">100%</span>
                        <span className="text-[7.5px] font-semibold text-stone-500 uppercase">Organic Oils</span>
                      </div>
                      <div className="bg-white p-2 rounded-xl border border-stone-200/80 shadow-2xs text-center">
                        <span className="text-[11px] font-black text-amber-600 block">4.95 ★</span>
                        <span className="text-[7.5px] font-semibold text-stone-500 uppercase">850+ Reviews</span>
                      </div>
                      <div className="bg-white p-2 rounded-xl border border-stone-200/80 shadow-2xs text-center">
                        <span className="text-[11px] font-black text-emerald-700 block">25+ Yrs</span>
                        <span className="text-[7.5px] font-semibold text-stone-500 uppercase">Master Healers</span>
                      </div>
                    </div>

                    {/* ── 3. INTERACTIVE CATEGORY FILTER PILLS ── */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between px-0.5">
                        <h3 className="text-[10px] font-extrabold text-[#193826] uppercase tracking-wider">
                          Spa Rituals Menu
                        </h3>
                        <span className="text-[7.5px] bg-[#edf0e8] text-[#193826] font-bold px-1.5 py-0.5 rounded-full">
                          {filteredServices.length} Therapies
                        </span>
                      </div>

                      <div className="flex gap-1 overflow-x-auto pb-0.5 [&::-webkit-scrollbar]:hidden">
                        {(["All", "Massages", "Facials", "Aromatherapy", "Holistic"] as const).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setCategoryFilter(cat);
                              playSpaChime("soft");
                            }}
                            className={`text-[8px] font-bold px-2 py-0.5 rounded-full transition-all shrink-0 cursor-pointer ${
                              categoryFilter === cat
                                ? "bg-[#193826] text-white shadow-2xs"
                                : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      {/* Service Items List */}
                      <div className="space-y-1.5 pt-1">
                        {filteredServices.map((serv) => {
                          const isHighlighted = SPA_SERVICES[activeServiceIdx].id === serv.id;
                          return (
                            <div
                              key={serv.id}
                              onClick={() => {
                                const foundIdx = SPA_SERVICES.findIndex((s) => s.id === serv.id);
                                if (foundIdx !== -1) setActiveServiceIdx(foundIdx);
                                setIsAutoPlaying(false);
                                playSpaChime("soft");
                              }}
                              className={`p-2 rounded-xl transition-all cursor-pointer border space-y-1 ${
                                isHighlighted
                                  ? "bg-[#edf0e8]/90 border-[#193826] shadow-xs ring-1 ring-[#193826]/30"
                                  : "bg-white border-stone-200/80 hover:border-[#193826]/40 shadow-2xs"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div
                                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                      isHighlighted
                                        ? "bg-[#193826] text-white"
                                        : "bg-[#edf0e8] text-[#193826]"
                                    }`}
                                  >
                                    <Leaf size={12} />
                                  </div>
                                  <div className="min-w-0">
                                    <h4
                                      className={`text-[9.5px] font-bold truncate leading-tight ${
                                        isHighlighted ? "text-[#193826]" : "text-stone-800"
                                      }`}
                                    >
                                      {serv.title}
                                    </h4>
                                    <p className="text-[7.5px] text-stone-500 truncate">
                                      {serv.category} • {serv.duration}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <span className="text-[8px] font-black text-[#193826] bg-[#edf0e8] px-1.5 py-0.5 rounded">
                                    {serv.price}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setBookingService(serv);
                                      setBookingConfirmed(false);
                                      playSpaChime("soft");
                                    }}
                                    className="w-5 h-5 rounded-md bg-[#193826] text-white flex items-center justify-center hover:bg-[#234d35] cursor-pointer"
                                    title="Quick reserve"
                                  >
                                    <ArrowUpRight size={10} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* ── 4. CONCIERGE CHAT & INSTANT GUIDANCE ── */}
                    <div className="bg-white rounded-2xl p-2.5 border border-[#193826]/12 shadow-xs space-y-2">
                      <div className="flex items-center justify-between border-b border-stone-100 pb-1.5">
                        <div className="flex items-center gap-1.5">
                          <div className="relative">
                            <div className="w-6 h-6 rounded-full bg-[#193826] text-white font-bold text-[8.5px] flex items-center justify-center border border-white shadow-2xs">
                              EV
                            </div>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 border border-white absolute -bottom-0.5 -right-0.5" />
                          </div>
                          <div>
                            <h4 className="text-[9.5px] font-extrabold text-[#193826] leading-tight">
                              Elena Vance
                            </h4>
                            <p className="text-[7px] text-stone-500 leading-none">
                              Master Spa Concierge • Online
                            </p>
                          </div>
                        </div>

                        <span className="text-[7px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                          Active Now
                        </span>
                      </div>

                      {/* Chat Messages */}
                      <div className="space-y-1.5 py-1">
                        {chatMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex flex-col ${msg.sender === "guest" ? "items-end" : "items-start"}`}
                          >
                            <div
                              className={`max-w-[88%] rounded-xl px-2.5 py-1.5 text-[8.5px] leading-relaxed shadow-2xs ${
                                msg.sender === "guest"
                                  ? "bg-[#193826] text-white rounded-br-none"
                                  : "bg-[#edf0e8] text-[#193826] rounded-bl-none border border-[#193826]/10"
                              }`}
                            >
                              <p>{msg.text}</p>
                              {msg.badge && (
                                <div className="mt-1 pt-1 border-t border-[#193826]/15 flex items-center gap-1 text-[7.5px] font-bold text-[#193826]">
                                  <Sparkles size={8} />
                                  <span>{msg.badge}</span>
                                </div>
                              )}
                            </div>
                            <span className="text-[6.5px] text-stone-400 mt-0.5 px-1">{msg.time}</span>
                          </div>
                        ))}

                        {isTyping && (
                          <div className="flex items-center gap-1 bg-[#edf0e8] text-[#193826] px-2.5 py-1.5 rounded-xl rounded-bl-none w-fit">
                            <span className="w-1.5 h-1.5 bg-[#193826] rounded-full animate-bounce" />
                            <span className="w-1.5 h-1.5 bg-[#193826] rounded-full animate-bounce [animation-delay:0.15s]" />
                            <span className="w-1.5 h-1.5 bg-[#193826] rounded-full animate-bounce [animation-delay:0.3s]" />
                          </div>
                        )}
                      </div>

                      {/* Quick Tappable Questions */}
                      <div className="space-y-1 pt-1 border-t border-stone-100">
                        <span className="text-[7px] font-bold text-stone-400 uppercase tracking-wider block">
                          Tap to ask concierge:
                        </span>
                        <div className="space-y-1">
                          {PRESET_QUESTIONS.map((qa) => (
                            <button
                              key={qa.id}
                              type="button"
                              onClick={() => handleAskQuestion(qa)}
                              className="w-full text-left bg-stone-50 hover:bg-[#edf0e8] text-[#193826] p-1.5 rounded-lg border border-stone-200/80 text-[7.5px] leading-snug transition-colors flex items-center justify-between group cursor-pointer"
                            >
                              <span className="truncate pr-1 font-medium">{qa.question}</span>
                              <Send size={8} className="text-stone-400 group-hover:text-[#193826] shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Quick Call To Action inside phone */}
                    <div className="bg-gradient-to-br from-[#193826] to-[#12281b] rounded-2xl p-3 text-white text-center space-y-1.5 shadow-md">
                      <h4 className="text-[10px] font-bold text-white">Experience Timeless Calm</h4>
                      <p className="text-[7.5px] text-white/80 leading-relaxed max-w-[210px] mx-auto">
                        Reserve your private garden suite and disconnect from the hectic world.
                      </p>
                      <a
                        href="#booking"
                        className="inline-block w-full bg-[#f8f6f1] hover:bg-white text-[#193826] font-bold text-[8.5px] py-1.5 rounded-lg shadow-sm transition-all cursor-pointer"
                      >
                        Reserve via Sanctuary Desk →
                      </a>
                    </div>
                  </div>

                  {/* ── 5. IN-PHONE BOOKING DRAWER / MODAL ── */}
                  {bookingService && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-end justify-center p-2 z-50 animate-in fade-in duration-200">
                      <div className="bg-white rounded-3xl p-3.5 text-left shadow-2xl space-y-2.5 w-full border border-stone-200 animate-in slide-in-from-bottom-6 duration-300">
                        <div className="flex items-center justify-between pb-1 border-b border-stone-100">
                          <div className="flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-[#193826] text-white flex items-center justify-center">
                              <Leaf size={10} />
                            </div>
                            <span className="text-[9.5px] font-bold text-[#193826]">Ritual Reservation</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setBookingService(null)}
                            className="w-5 h-5 rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 flex items-center justify-center cursor-pointer"
                          >
                            <X size={10} />
                          </button>
                        </div>

                        {!bookingConfirmed ? (
                          <>
                            <div>
                              <h4 className="text-[11px] font-bold text-[#193826] leading-tight">
                                {bookingService.title}
                              </h4>
                              <p className="text-[8px] text-stone-500">
                                {bookingService.duration} • {bookingService.price} • Garden Suite
                              </p>
                            </div>

                            <div>
                              <span className="text-[7.5px] font-bold text-stone-400 uppercase tracking-wider block mb-1">
                                Select Preferred Time:
                              </span>
                              <div className="grid grid-cols-3 gap-1">
                                {["10:00 AM", "02:30 PM", "05:00 PM"].map((slot) => (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => {
                                      setSelectedTimeSlot(slot);
                                      playSpaChime("soft");
                                    }}
                                    className={`py-1 text-[8px] font-bold rounded-lg border text-center transition-all cursor-pointer ${
                                      selectedTimeSlot === slot
                                        ? "bg-[#193826] text-white border-[#193826]"
                                        : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setBookingConfirmed(true);
                                playSpaChime("confirm");
                              }}
                              className="w-full bg-[#193826] hover:bg-[#234d35] text-white font-bold text-[9.5px] py-2 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <span>Confirm Reservation</span>
                              <CheckCircle2 size={11} />
                            </button>
                          </>
                        ) : (
                          <div className="text-center py-2 space-y-2">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                              <Check size={16} />
                            </div>
                            <h4 className="text-[11px] font-bold text-[#193826]">
                              Ritual Reserved!
                            </h4>
                            <p className="text-[8px] text-stone-600 leading-snug">
                              Reserved for {selectedTimeSlot}. Our concierge will welcome you with complimentary herbal tea.
                            </p>
                            <a
                              href="#booking"
                              onClick={() => setBookingService(null)}
                              className="block w-full bg-[#193826] text-white font-bold text-[9px] py-1.5 rounded-lg shadow-xs cursor-pointer"
                            >
                              Complete Details on Page →
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── Right Column: Key Spa Offerings & Value Props ── */}
            <div className="w-full lg:w-[32%] text-white z-10 flex flex-col gap-6 lg:pl-6">
              {/* Feature Card 1 */}
              <div className="p-5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.12] transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-emerald-200 border border-white/20">
                  <Leaf size={22} />
                </div>
                <h3 className="font-bold text-lg text-white mb-1.5">
                  100% Pure Organic Botanicals
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                  Wildcrafted plant essences, cold-pressed therapeutic oils, and pure hydrosols harvested sustainably with zero artificial synthetics.
                </p>
              </div>

              {/* Feature Card 2 */}
              <div className="p-5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.12] transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-amber-200 border border-white/20">
                  <Flower2 size={22} />
                </div>
                <h3 className="font-bold text-lg text-white mb-1.5">
                  Licensed Master Practitioners
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                  Over 25 years of ancestral eastern massage, deep fascial bodywork, and ayurvedic healing customized to your body&apos;s natural rhythm.
                </p>
              </div>

              {/* Feature Card 3 */}
              <div className="p-5 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.12] transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-3 text-sky-200 border border-white/20">
                  <Droplets size={22} />
                </div>
                <h3 className="font-bold text-lg text-white mb-1.5">
                  Private Garden Treatment Suites
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                  Acoustically isolated pavilions surrounded by tropical greenery, soft natural sunlight, and private eucalyptus steam showers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Partner / Press Mentions Animated Flowing Ribbon ── */}
        <div className="mt-16 lg:mt-24 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-2">
          <p className="text-center text-xs font-semibold tracking-[0.2em] text-[#193826]/60 uppercase mb-6">
            Celebrated in Leading Luxury &amp; Wellness Publications
          </p>

          <div className="animate-press-flow flex items-center gap-12 sm:gap-20 lg:gap-28 pr-12 sm:pr-20 lg:pr-28">
            {[...PRESS_LOGOS, ...PRESS_LOGOS, ...PRESS_LOGOS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex flex-col items-center shrink-0 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-[#193826]">
                  {item.name}
                </span>
                <span className="text-[8.5px] font-bold tracking-[0.25em] text-[#556353] uppercase mt-0.5">
                  {item.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
