"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

type ChatAction = {
  label: string;
  href: string;
};

type QuickQA = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  actions?: ChatAction[];
};

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  actions?: ChatAction[];
};

const FIXED_QAS: QuickQA[] = [
  {
    id: "route",
    question: "Allen Wellness Care-ലേക്ക് എങ്ങനെ വരാം?",
    answer:
      "തൃശ്ശൂർ റോഡ് വഴി വരുമ്പോൾ നടുവിലാൽ (Naduvilal) ഇടത്തോട്ടും, എം.ജി റോഡ് (MG Road) വഴി വരുമ്പോൾ ആദ്യത്തെ വലത്തോട്ടും തിരിയുക.\nമാച്ചിങ്ങൽ ലൈൻ (Machingal Line), രാജധാനി ഹോട്ടലിന് സമീപം, മർവ ആർക്കേഡ് (Marva Arcade) ബിൽഡിംഗ് രണ്ടാം നിലയിലാണ് Allen Wellness Care.",
    keywords: [
      "വഴി",
      "എങ്ങനെ",
      "വരാം",
      "ലൊക്കേഷൻ",
      "സ്ഥലം",
      "varam",
      "angane",
      "engane",
      "vazhi",
      "route",
      "road",
      "location",
      "address",
      "where",
      "map",
      "reach",
      "machingal",
      "marva",
      "naduvilal",
      "nadavuvilal",
    ],
    actions: [
      {
        label: "ലൊക്കേഷൻ മാപ്പ് കാണുക",
        href: "/#location",
      },
    ],
  },
  {
    id: "contact",
    question: "വിളിക്കാനുള്ള നമ്പർ ഏതാണ്?",
    answer: "ബന്ധപ്പെടാനുള്ള നമ്പറുകൾ:\n• 9946136831\n• 7921846831",
    keywords: [
      "നമ്പർ",
      "ഫോൺ",
      "വിളിക്ക",
      "ബുക്ക്",
      "ബന്ധപ്പെട",
      "number",
      "connect",
      "call",
      "phone",
      "contact",
      "book",
      "appointment",
      "9946136831",
      "7921846831",
    ],
    actions: [
      { label: "വിളിക്കുക: 9946136831", href: "tel:+919946136831" },
      { label: "വിളിക്കുക: 7921846831", href: "tel:+917921846831" },
    ],
  },
  {
    id: "hours",
    question: "എപ്പോഴൊക്കെയാണ് തുറന്നിരിക്കുക?",
    answer:
      "തിങ്കൾ മുതൽ ഞായർ വരെ (എല്ലാ ദിവസവും തുറന്നിരിക്കും)\nസമയം: രാവിലെ 10:00 AM – വൈകിട്ട് 6:00 PM",
    keywords: [
      "എപ്പോൾ",
      "സമയം",
      "തുറ",
      "ദിവസം",
      "ഞായർ",
      "തിങ്കൾ",
      "open",
      "eppo",
      "eppozhokke",
      "apoyoke",
      "ennu",
      "time",
      "timing",
      "hour",
      "sunday",
      "monday",
      "day",
    ],
  },
  {
    id: "services",
    question: "എന്തൊക്കെ സേവനങ്ങളാണ് ഉള്ളത്?",
    answer:
      "ലഭ്യമായ സേവനങ്ങളും നിരക്കുകളും:\n• നോർമൽ മസാജ് (Normal Massage) — ₹1,000\n• ഡീപ് ടിഷ്യു മസാജ് (Deep Tissue Massage) — ₹1,500\n• ഫോർ-ഹാൻഡ് ബട്ടർഫ്ലൈ മസാജ് (Four-Hand Butterfly Massage) — ₹2,000\n• സ്ക്രബ് & ഓയിൽ മസാജ് (Scrub & Oil Massage · 1 മണിക്കൂർ 30 മിനിറ്റ്) — ₹2,500",
    keywords: [
      "സേവനം",
      "സേവനങ്ങൾ",
      "മസാജ്",
      "നിരക്ക്",
      "റേറ്റ്",
      "വില",
      "service",
      "services",
      "enthoke",
      "rate",
      "price",
      "cost",
      "massage",
      "scrub",
      "butterfly",
      "deep tissue",
      "list",
    ],
    actions: [
      {
        label: "സേവനങ്ങൾ കാണുക",
        href: "/#services",
      },
    ],
  },
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "bot",
  text: "നമസ്കാരം! ഞാൻ ഋതു. Allen Wellness Care-ലേക്ക് സ്വാഗതം. താഴെയുള്ള ചോദ്യങ്ങളിൽ ഒന്ന് തിരഞ്ഞെടുക്കൂ:",
};

export function ChatBotFloat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const askFixedQuestion = (qa: QuickQA) => {
    const stamp = `${qa.id}-${messages.length}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: "user", text: qa.question },
      { id: `b-${stamp}`, sender: "bot", text: qa.answer, actions: qa.actions },
    ]);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const matched = FIXED_QAS.find((qa) =>
      qa.keywords.some((kw) => lower.includes(kw))
    );

    const stamp = `custom-${messages.length}`;
    const reply: ChatMessage = matched
      ? {
          id: `b-${stamp}`,
          sender: "bot",
          text: matched.answer,
          actions: matched.actions,
        }
      : {
          id: `b-${stamp}`,
          sender: "bot",
          text: "കൂടുതൽ വിവരങ്ങൾക്കും ബുക്കിംഗിനും 9946136831 അല്ലെങ്കിൽ 7921846831 എന്ന നമ്പറുകളിൽ വിളിക്കുക, അല്ലെങ്കിൽ താഴെയുള്ള ചോദ്യങ്ങൾ തിരഞ്ഞെടുക്കുക.",
          actions: [
            { label: "വിളിക്കുക: 9946136831", href: "tel:+919946136831" },
            { label: "വിളിക്കുക: 7921846831", href: "tel:+917921846831" },
          ],
        };

    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: "user", text: trimmed },
      reply,
    ]);
    setInput("");
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  };

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="Chat with Rithu at Allen Wellness Care"
          className="fixed right-4 sm:right-5 bottom-[144px] sm:bottom-[158px] z-[65] w-[min(360px,calc(100vw-32px))] rounded-[24px] bg-[#f8f6f1] text-[#1a1e18] shadow-[0_24px_54px_-12px_rgba(18,32,22,0.42)] border border-[#343d32]/15 overflow-hidden flex flex-col max-h-[min(520px,calc(100svh-180px))]"
        >
          {/* Header */}
          <div className="bg-[#193826] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/75 shrink-0">
                <Image
                  src="/retreat/rithu-avatar.jpg"
                  alt="Rithu, Allen Wellness Assistant"
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight truncate">
                  ഋതു (Rithu)
                </div>
                <div className="text-[11px] text-white/80 flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] inline-block shrink-0" />
                  <span className="truncate">Allen Wellness · തിങ്കൾ–ഞായർ</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset chat"
                title="Reset chat"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <RotateCcw size={14} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 bg-[#f8f6f1]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#193826]/20 shrink-0 mb-0.5">
                    <Image
                      src="/retreat/rithu-avatar.jpg"
                      alt=""
                      fill
                      sizes="24px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed max-w-[82%] ${
                    msg.sender === "user"
                      ? "bg-[#193826] text-white rounded-br-sm"
                      : "bg-white text-[#292925] border border-[#343d32]/10 shadow-xs rounded-bl-sm"
                  }`}
                >
                  <p className="m-0 !max-w-none whitespace-pre-line">{msg.text}</p>
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((act) => (
                        <a
                          key={act.label}
                          href={act.href}
                          onClick={() => {
                            if (act.href.startsWith("/#")) setOpen(false);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193826] bg-[#edf0e8] hover:bg-[#e1e6da] px-3 py-1.5 rounded-full transition-colors"
                        >
                          {act.href.startsWith("tel:") && <Phone size={12} />}
                          {act.href.includes("location") && <MapPin size={12} />}
                          <span>{act.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          {/* Fixed Quick Questions */}
          <div className="px-3.5 py-2.5 bg-[#f2efe6] border-t border-[#343d32]/10">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#555b4e] mb-1.5">
              പ്രധാന ചോദ്യങ്ങൾ
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-0.5">
              {FIXED_QAS.map((qa) => (
                <button
                  key={qa.id}
                  type="button"
                  onClick={() => askFixedQuestion(qa)}
                  className="text-left text-[11.5px] font-medium text-[#193826] bg-white hover:bg-[#193826] hover:text-white border border-[#343d32]/15 rounded-full px-2.5 py-1 transition-colors"
                >
                  {qa.question}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-[#343d32]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ഋതുവിനോട് ചോദിക്കൂ..."
              aria-label="Ask Rithu a question"
              className="flex-1 text-[13px] px-3 py-2 rounded-full bg-[#f8f6f1] border border-[#343d32]/15 text-[#1a1e18] placeholder:text-[#7c8376] focus:outline-none focus:border-[#193826]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#193826] hover:bg-[#234d35] text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <Send size={14} />
            </button>
          </form>
        </section>
      )}

      {/* Floating Bottom-Right Trigger Button (directly above WhatsApp) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close chat with Rithu" : "Chat with Rithu"}
        className="chatbot-float fixed right-4 sm:right-5 bottom-[80px] sm:bottom-[90px] z-[60] flex h-[50px] w-[50px] sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-[#193826] text-white shadow-[0_12px_28px_-6px_rgba(18,52,32,0.42)] ring-4 ring-white/88 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
      >
        {!open && (
          <span
            className="chatbot-badge-pill absolute right-[58px] sm:right-[64px] whitespace-nowrap inline-flex items-center gap-1.5 bg-white text-[#193826] border border-[#193826]/15 text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-[0_10px_24px_-6px_rgba(18,52,32,0.28)]"
            aria-hidden="true"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
            </span>
            <span>Ask Rithu</span>
          </span>
        )}
        {open ? (
          <X size={22} />
        ) : (
          <>
            <span className="relative w-full h-full rounded-full overflow-hidden block border-2 border-[#193826]">
              <Image
                src="/retreat/rithu-avatar.jpg"
                alt="Rithu, Allen Wellness Assistant"
                fill
                sizes="54px"
                className="object-cover object-top"
              />
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#193826] text-white border-2 border-white flex items-center justify-center shadow-xs"
            >
              <MessageCircle size={10} fill="currentColor" />
            </span>
          </>
        )}
      </button>
    </>
  );
}
