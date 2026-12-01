"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Sparkles,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Check,
  CheckCircle2,
  ArrowUpRight,
  Send,
  X,
  Leaf,
  Flower2,
  Droplets
} from "lucide-react";

import { treatments as SPA_SERVICES } from "./treatment-menu";

type ServiceItem = (typeof SPA_SERVICES)[number];

interface ChatMessage {
  id: string;
  sender: "concierge" | "guest";
  text: string;
  badge?: string;
  time: string;
}

const PRESET_QUESTIONS = [
  {
    id: "pressure",
    question: "Which massage uses firmer pressure?",
    reply: SPA_SERVICES[1].description,
    badge: SPA_SERVICES[1].price,
  },
  {
    id: "butterfly",
    question: "What is a four-hand butterfly massage?",
    reply: SPA_SERVICES[2].description,
    badge: SPA_SERVICES[2].price,
  },
  {
    id: "scrub",
    question: "How long is the scrub and oil massage?",
    reply: "The session lasts 1 hour 30 minutes and includes a body scrub followed by an oil massage.",
    badge: SPA_SERVICES[3].price,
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
      className="spa-experience-section py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#f8f6f1] text-[#193826]"
    >
      {/* Subtle organic radial dots backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage: "radial-gradient(rgba(25, 56, 38, 0.22) 1.2px, transparent 1.2px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 90%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 90%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* ── Main Signature Container: Sleek Forest Green Card with Overhanging Phone ── */}
        <div
          className="rounded-[36px] sm:rounded-[44px] px-6 sm:px-10 lg:px-16 py-12 lg:py-20 flex flex-col lg:flex-row items-center justify-between relative lg:mt-16 lg:mb-16 shadow-[0_24px_60px_-12px_rgba(25,56,38,0.45)] min-h-[450px] text-white"
          style={{
            background: "linear-gradient(135deg, #193826 0%, #1d442e 55%, #132a1d 100%)",
          }}
        >
          {/* Clipped background glow orbs */}
          <div className="absolute inset-0 rounded-[36px] sm:rounded-[44px] overflow-hidden pointer-events-none">
            <div
              className="absolute -top-28 -left-28 w-80 h-80 rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle, #3d7a55 0%, transparent 70%)" }}
            />
            <div
              className="absolute -bottom-28 -right-28 w-80 h-80 rounded-full opacity-25 blur-3xl"
              style={{ background: "radial-gradient(circle, #aa824c 0%, transparent 70%)" }}
            />
          </div>

          {/* ── Left Column: Minimal Heading, Short Text & Single CTA ── */}
          <div className="w-full lg:w-[32%] text-white z-10 mb-10 lg:mb-0">
            <h2 className="spa-exp-heading text-white">
              Our Sanctuary
            </h2>
            <p className="text-white/90 leading-relaxed text-sm sm:text-base font-normal mb-7 max-w-sm">
              At Allen Wellness, we blend mindful bodywork, wildcrafted botanical oils, and unhurried holistic rituals to calm your nervous system and restore inner balance.
            </p>
            <a href="#booking" className="spa-exp-cta-btn">
              <span className="spa-exp-cta-arrow">
                <ArrowUpRight size={17} strokeWidth={2.4} />
              </span>
              <span>Book a Ritual</span>
            </a>
          </div>

          {/* ── Center Column: Interactive Mobile Phone Mockup (Overhangs Card on Desktop) ── */}
          <div className="w-full lg:w-[36%] flex justify-center z-20 my-4 lg:my-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 shrink-0">
            <div
              className="w-[304px] xs:w-[316px] sm:w-[322px] h-[636px] min-h-[636px] max-h-[636px] shrink-0 rounded-[48px] p-[8px] shadow-[0_32px_80px_rgba(0,0,0,0.52)] relative flex flex-col select-none overflow-hidden mx-auto transition-transform duration-300 hover:scale-[1.01]"
              style={{
                background: "linear-gradient(135deg, #181d19 0%, #0d120e 100%)",
                border: "3px solid #36443a",
                boxShadow: "0 30px 75px rgba(0,0,0,0.5), inset 0 0 0 1.5px rgba(255,255,255,0.12)",
              }}
            >
              {/* ── Phone Screen Inner Container ── */}
              <div className="w-full h-full min-h-[614px] max-h-[614px] bg-[#fbfaf7] rounded-[40px] overflow-hidden flex flex-col relative text-[#193826]">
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
                            alt={activeService.alt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="280px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                          <div className="absolute top-1.5 left-1.5 bg-[#193826]/85 backdrop-blur-md text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full">
                            {activeService.duration ?? activeService.detail}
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

                        {/* Treatment description */}
                        <p className="text-[8.5px] text-stone-600 leading-snug line-clamp-2">
                          {activeService.description}
                        </p>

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
                        {(["All", "Massage", "Body Care"] as const).map((cat) => (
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
                                      {serv.duration ?? serv.detail}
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
                        Choose a massage or body care treatment for your visit.
                      </p>
                      <a
                        href="#booking"
                        className="spa-phone-light-cta inline-block w-full font-bold text-[8.5px] py-1.5 rounded-lg shadow-sm transition-all cursor-pointer"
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
                                {[bookingService.price, bookingService.duration].filter(Boolean).join(" · ")}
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
                              className="spa-phone-dark-cta block w-full font-bold text-[9px] py-1.5 rounded-lg shadow-xs cursor-pointer"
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

          {/* ── Right Column: Minimal Icon + 2-Line Highlights (Matches Reference Look) ── */}
          <div className="w-full lg:w-[32%] text-white z-10 flex flex-row justify-center lg:flex-col items-center lg:items-start gap-6 sm:gap-8 lg:gap-10 lg:pl-8 mt-8 lg:mt-0">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/25 shadow-sm hover:scale-105 transition-transform" title="Pure organic botanical oils">
                <Leaf className="w-5 h-5 text-emerald-200" />
              </div>
              <h3 className="hidden lg:block spa-exp-right-title text-white">
                Pure organic botanical <br />
                oils &amp; remedies
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/25 shadow-sm hover:scale-105 transition-transform" title="Holistic bodywork & eastern healing">
                <Flower2 className="w-5 h-5 text-amber-200" />
              </div>
              <h3 className="hidden lg:block spa-exp-right-title text-white">
                Holistic bodywork &amp; <br />
                eastern healing
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/25 shadow-sm hover:scale-105 transition-transform" title="Serene garden suites & rituals">
                <Droplets className="w-5 h-5 text-sky-200" />
              </div>
              <h3 className="hidden lg:block spa-exp-right-title text-white">
                Serene garden suites <br />
                &amp; bespoke rituals
              </h3>
            </div>
          </div>
        </div>

        {/* ── Partner / Press Mentions Animated Flowing Ribbon ── */}
        <div className="mt-20 lg:mt-36 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-2">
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
