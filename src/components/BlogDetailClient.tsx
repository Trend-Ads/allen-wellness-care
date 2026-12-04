"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Phone,
  Play,
  Pause,
  RotateCcw,
  Share2,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import type { BlogPost } from "@/data/blogs";
import { treatments } from "@/components/treatment-menu";

function CalmingBreathWidget() {
  const [active, setActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);

  const phases = useMemo(
    () => [
      { label: "Inhale Slowly", seconds: 4, hint: "Breathe in warm botanical calm through your nose" },
      { label: "Hold Softly", seconds: 4, hint: "Let your shoulders drop away from your ears" },
      { label: "Exhale Gently", seconds: 6, hint: "Release tension cleanly through a soft exhale" },
    ],
    []
  );

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((curr) => {
          const next = (curr + 1) % phases.length;
          return next;
        });
        return phases[(phaseIdx + 1) % phases.length].seconds;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [active, phaseIdx, phases]);

  const currentPhase = phases[phaseIdx];
  const scaleClass =
    !active
      ? "scale-100"
      : phaseIdx === 0
      ? "scale-115"
      : phaseIdx === 1
      ? "scale-115"
      : "scale-95";

  return (
    <div className="blog-detail-breath-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="blog-detail-mini-chip">
            <Sparkles size={13} />
            Interactive 4-4-6 Breathing Pacer
          </span>
          <h3 className="blog-detail-widget-title">Try a 60-Second Nervous System Reset</h3>
          <p className="blog-detail-widget-copy">
            Practice the gentle breathing cadence our therapists recommend at the start of every aromatherapy session.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setActive((prev) => !prev)}
            className="blog-detail-pill-btn"
          >
            {active ? <Pause size={15} /> : <Play size={15} />}
            <span>{active ? "Pause" : "Start Breath"}</span>
          </button>
          <button
            type="button"
            aria-label="Reset breathing timer"
            onClick={() => {
              setActive(false);
              setPhaseIdx(0);
              setSecondsLeft(4);
            }}
            className="blog-detail-icon-btn"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-center gap-6 bg-white/80 rounded-2xl p-5 border border-[#343d32]/10">
        <div className="relative flex items-center justify-center w-28 h-28 shrink-0">
          <div
            className={`w-24 h-24 rounded-full bg-[#193826]/12 border-2 border-[#193826]/35 flex flex-col items-center justify-center transition-transform duration-1000 ease-in-out ${scaleClass}`}
          >
            <span className="text-2xl font-bold text-[#193826] tabular-nums">{secondsLeft}s</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#505947]">
              {active ? "Active" : "Ready"}
            </span>
          </div>
        </div>

        <div className="text-center sm:text-left">
          <div className="text-base font-bold text-[#193826]">{currentPhase.label}</div>
          <p className="blog-detail-muted text-sm mt-1">{currentPhase.hint}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
            {phases.map((p, idx) => (
              <span
                key={p.label}
                className={`text-xs font-semibold px-3 py-1 rounded-full border transition-colors ${
                  idx === phaseIdx
                    ? "bg-[#193826] text-white border-[#193826]"
                    : "bg-[#f8f6f1] text-[#505947] border-[#343d32]/15"
                }`}
              >
                {p.label} ({p.seconds}s)
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const EMPTY_ARRAY_JSON = "[]";

function subscribeToStorageKey(key: string) {
  return (onStoreChange: () => void) => {
    const handler = (event: Event) => {
      if (event instanceof StorageEvent && event.key && event.key !== key) return;
      onStoreChange();
    };
    window.addEventListener("storage", handler);
    window.addEventListener(`allen-storage-${key}`, handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener(`allen-storage-${key}`, handler);
    };
  };
}

function readStorageArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key) || EMPTY_ARRAY_JSON;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BlogDetailClient({
  post,
  prevPost,
  nextPost,
}: {
  post: BlogPost;
  prevPost: BlogPost;
  nextPost: BlogPost;
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState(post.sections[0]?.id ?? "");
  const [activeTabId, setActiveTabId] = useState(post.interactiveTabs[0]?.id ?? "");
  const [checklistFilter, setChecklistFilter] = useState<"All" | "Before Session" | "After Session">("All");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const bookmarkKey = "allen-blog-bookmarks";
  const checksKey = `allen-blog-checks-${post.slug}`;

  const bookmarksRaw = useSyncExternalStore(
    useMemo(() => subscribeToStorageKey(bookmarkKey), []),
    () => {
      try {
        return localStorage.getItem(bookmarkKey) || EMPTY_ARRAY_JSON;
      } catch {
        return EMPTY_ARRAY_JSON;
      }
    },
    () => EMPTY_ARRAY_JSON
  );

  const checksRaw = useSyncExternalStore(
    useMemo(() => subscribeToStorageKey(checksKey), [checksKey]),
    () => {
      try {
        return localStorage.getItem(checksKey) || EMPTY_ARRAY_JSON;
      } catch {
        return EMPTY_ARRAY_JSON;
      }
    },
    () => EMPTY_ARRAY_JSON
  );

  const bookmarked = useMemo(() => {
    try {
      const parsed = JSON.parse(bookmarksRaw);
      return Array.isArray(parsed) && parsed.includes(post.slug);
    } catch {
      return false;
    }
  }, [bookmarksRaw, post.slug]);

  const checkedIds = useMemo(() => {
    try {
      const parsed = JSON.parse(checksRaw);
      return Array.isArray(parsed) ? (parsed as string[]) : [];
    } catch {
      return [];
    }
  }, [checksRaw]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(Math.round(pct));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionEls = post.sections
      .map((sec) => document.getElementById(sec.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sectionEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: 0.05 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [post.sections]);

  const toggleBookmark = () => {
    const saved = readStorageArray(bookmarkKey);
    const updated = saved.includes(post.slug)
      ? saved.filter((item) => item !== post.slug)
      : [...saved, post.slug];
    try {
      localStorage.setItem(bookmarkKey, JSON.stringify(updated));
      window.dispatchEvent(new Event(`allen-storage-${bookmarkKey}`));
    } catch {
      // Ignore storage failures
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const toggleCheck = (id: string) => {
    const current = readStorageArray(checksKey);
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    try {
      localStorage.setItem(checksKey, JSON.stringify(updated));
      window.dispatchEvent(new Event(`allen-storage-${checksKey}`));
    } catch {
      // Ignore storage failures
    }
  };

  const activeTab =
    post.interactiveTabs.find((tab) => tab.id === activeTabId) ?? post.interactiveTabs[0];
  const activeTabTreatment = treatments.find(
    (item) => item.id === activeTab?.recommendedTreatmentId
  );

  const visibleChecklist = post.checklist.filter((item) =>
    checklistFilter === "All" ? true : item.phase === checklistFilter
  );

  const recommendedTreatments = treatments.filter((t) =>
    post.recommendedTreatmentIds.includes(t.id)
  );

  return (
    <div id="top" className="blog-detail-page">
      {/* Live Reading Progress Bar */}
      <div className="blog-detail-progress-track" aria-hidden="true">
        <div
          className="blog-detail-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Article Hero Header */}
      <header className="blog-detail-hero">
        <div className="blog-detail-container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <Link href="/#blogs" className="blog-detail-back-link">
              <ArrowLeft size={16} />
              <span>Back to All Articles</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleBookmark}
                aria-pressed={bookmarked}
                className={`blog-detail-action-pill ${bookmarked ? "is-active" : ""}`}
              >
                <Bookmark size={14} fill={bookmarked ? "currentColor" : "none"} />
                <span>{bookmarked ? "Saved" : "Save"}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="blog-detail-action-pill"
              >
                {copied ? <Check size={14} /> : <Share2 size={14} />}
                <span>{copied ? "Link Copied" : "Share"}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="blog-detail-category-chip">
              <span className="blog-detail-chip-dot" />
              {post.category}
            </span>
            <span className="blog-detail-meta-pill">
              <Clock size={13} />
              {post.readTime}
            </span>
            <span className="blog-detail-meta-pill">{post.publishedAt}</span>
          </div>

          <h1 className="blog-detail-title">{post.title}</h1>
          <p className="blog-detail-subtitle">{post.subtitle}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 mt-6 border-t border-[#343d32]/12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#193826] text-white flex items-center justify-center font-semibold text-xs">
                AW
              </div>
              <div>
                <div className="text-sm font-bold text-[#1a1e18]">{post.author.name}</div>
                <div className="text-xs text-[#5d6356]">{post.author.role}</div>
              </div>
            </div>

            <a href="tel:+918921846831" className="services-cta-btn">
              <span className="services-cta-arrow">
                <Phone size={15} strokeWidth={2.3} />
              </span>
              <span>Call to Book · +91 89218 46831</span>
            </a>
          </div>

          <div className="blog-detail-hero-photo">
            <Image
              src={post.image}
              alt={post.alt}
              fill
              priority
              sizes="(max-width: 768px) 94vw, 1140px"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <main className="blog-detail-body">
        <div className="blog-detail-container">
          <div className="blog-detail-grid">
            {/* Left Sticky Rail */}
            <aside className="blog-detail-sidebar" aria-label="Article navigation and booking">
              <div className="blog-detail-toc-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#505947]">
                    In This Guide
                  </span>
                  <span className="text-xs font-bold text-[#193826] tabular-nums">
                    {scrollProgress}% read
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-[#e3e6dc] overflow-hidden mb-4">
                  <div
                    className="h-full bg-[#193826] transition-all duration-150"
                    style={{ width: `${scrollProgress}%` }}
                  />
                </div>

                <nav className="flex flex-col gap-1.5" aria-label="Article sections">
                  {post.sections.map((section) => {
                    const isCurrent = activeSectionId === section.id;
                    return (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`blog-detail-toc-link ${isCurrent ? "is-active" : ""}`}
                      >
                        {section.heading}
                      </a>
                    );
                  })}
                  <a href="#interactive-planner" className="blog-detail-toc-link">
                    {post.interactiveTitle}
                  </a>
                  <a href="#session-checklist" className="blog-detail-toc-link">
                    Pre &amp; Post-Session Checklist
                  </a>
                </nav>
              </div>

              <div className="blog-detail-sidebar-cta">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#e9e1d4]">
                  Allen Wellness Sanctuary
                </span>
                <h2 className="blog-detail-sidebar-cta-title">
                  Ready to unwind in person?
                </h2>
                <p className="blog-detail-sidebar-cta-copy">
                  Open Monday – Sunday, 10:00 AM – 8:00 PM at Second Floor, Marva Arcade Building, Machingal Line, near Rajadhani Hotel, MG Road, Thrissur.
                </p>
                <a href="tel:+918921846831" className="spa-exp-cta-btn w-full justify-center">
                  <span className="spa-exp-cta-arrow">
                    <Phone size={15} strokeWidth={2.3} />
                  </span>
                  <span>Call to Book · +91 89218 46831</span>
                </a>
              </div>
            </aside>

            {/* Right Article Content Column */}
            <article className="blog-detail-article">
              <div className="blog-detail-lead-box">
                <p className="blog-detail-lead-text">{post.excerpt}</p>
              </div>

              {/* Interactive Tabbed Explorer */}
              <section id="interactive-planner" className="blog-detail-interactive-card">
                <div className="mb-5">
                  <span className="blog-detail-mini-chip">
                    <Sparkles size={13} />
                    Interactive Guide
                  </span>
                  <h2 className="blog-detail-section-h2">{post.interactiveTitle}</h2>
                  <p className="blog-detail-muted text-sm sm:text-base mt-1.5">
                    {post.interactiveSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label={post.interactiveTitle}>
                  {post.interactiveTabs.map((tab) => {
                    const selected = tab.id === activeTab?.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`blog-detail-tab-btn ${selected ? "is-active" : ""}`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {activeTab && (
                  <div className="blog-detail-tab-panel" role="tabpanel">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#aa824c]">
                        {activeTab.tag}
                      </span>
                    </div>

                    <h3 className="blog-detail-panel-title">{activeTab.title}</h3>
                    <p className="blog-detail-panel-copy">{activeTab.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                      {activeTab.metrics.map((metric) => (
                        <div key={metric.label} className="blog-detail-metric-box">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#666d5e] block">
                            {metric.label}
                          </span>
                          <strong className="text-sm font-bold text-[#193826] mt-1 block">
                            {metric.value}
                          </strong>
                        </div>
                      ))}
                    </div>

                    {activeTabTreatment && (
                      <div className="mt-5 pt-5 border-t border-[#343d32]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                            <Image
                              src={activeTabTreatment.image}
                              alt={activeTabTreatment.alt}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#666d5e]">
                              Matched Treatment
                            </div>
                            <div className="text-sm font-bold text-[#1a1e18]">
                              {activeTabTreatment.title} · {activeTabTreatment.price}
                            </div>
                            <div className="text-xs text-[#555b4e]">
                              {activeTabTreatment.duration ?? activeTabTreatment.detail}
                            </div>
                          </div>
                        </div>

                        <a
                          href="tel:+918921846831"
                          className="services-cta-btn shrink-0"
                        >
                          <span className="services-cta-arrow">
                            <Phone size={15} strokeWidth={2.3} />
                          </span>
                          <span>Call to Book · +91 89218 46831</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </section>

              {/* Guided Breath Widget on Aromatherapy Post */}
              {post.slug === "how-aromatherapy-helps-reduce-stress-and-anxiety" && (
                <CalmingBreathWidget />
              )}

              {/* Article Sections */}
              <div className="space-y-10 my-10">
                {post.sections.map((section) => (
                  <section key={section.id} id={section.id} className="blog-detail-prose-section">
                    <h2 className="blog-detail-article-h2">{section.heading}</h2>
                    <p className="blog-detail-article-summary">{section.summary}</p>

                    <div className="space-y-4 mt-4">
                      {section.paragraphs.map((para, pIdx) => (
                        <p key={pIdx} className="blog-detail-paragraph">
                          {para}
                        </p>
                      ))}
                    </div>

                    {section.highlightStat && (
                      <div className="blog-detail-stat-callout">
                        <span className="blog-detail-stat-value">{section.highlightStat.value}</span>
                        <span className="blog-detail-stat-label">{section.highlightStat.label}</span>
                      </div>
                    )}

                    <ul className="blog-detail-keypoints">
                      {section.keyPoints.map((point) => (
                        <li key={point} className="blog-detail-keypoint-item">
                          <CheckCircle2 size={17} className="text-[#193826] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              {/* Interactive Readiness & Aftercare Checklist */}
              <section id="session-checklist" className="blog-detail-interactive-card">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                  <div>
                    <span className="blog-detail-mini-chip">
                      <CheckCircle2 size={13} />
                      Interactive Ritual Checklist
                    </span>
                    <h2 className="blog-detail-section-h2">Before &amp; After Your Visit</h2>
                    <p className="blog-detail-muted text-sm mt-1">
                      Tap each step as you prepare—{checkedIds.length} of {post.checklist.length} completed.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(["All", "Before Session", "After Session"] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setChecklistFilter(filter)}
                        className={`blog-detail-filter-pill ${
                          checklistFilter === filter ? "is-active" : ""
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {visibleChecklist.map((item) => {
                    const isChecked = checkedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleCheck(item.id)}
                        aria-pressed={isChecked}
                        className={`blog-detail-check-row ${isChecked ? "is-checked" : ""}`}
                      >
                        <span className={`blog-detail-checkbox ${isChecked ? "is-checked" : ""}`}>
                          {isChecked && <Check size={13} strokeWidth={3} />}
                        </span>
                        <div className="text-left flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-bold ${
                                isChecked ? "line-through text-[#666d5e]" : "text-[#1a1e18]"
                              }`}
                            >
                              {item.text}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#edf0e8] text-[#505947]">
                              {item.phase}
                            </span>
                          </div>
                          <p className="blog-detail-muted text-xs mt-1">{item.detail}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Interactive Therapist Q&A */}
              <section className="my-10">
                <h2 className="blog-detail-article-h2 mb-4">Therapist Quick Answers</h2>
                <div className="space-y-3">
                  {post.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="blog-detail-faq-item">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 p-5 text-left"
                        >
                          <span className="text-sm sm:text-base font-bold text-[#1a1e18]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            size={18}
                            className={`text-[#193826] shrink-0 transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#555b4e] border-t border-[#343d32]/10">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Recommended Treatments Strip */}
              <section className="blog-detail-treatments-strip">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#aa824c]">
                      Featured Treatments
                    </span>
                    <h2 className="blog-detail-article-h2 mt-1">Experience This Ritual at Allen</h2>
                  </div>
                  <a href="tel:+918921846831" className="text-sm font-bold text-[#193826] underline underline-offset-4">
                    Call +91 89218 46831
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendedTreatments.map((item) => (
                    <div key={item.id} className="blog-detail-treatment-card">
                      <div className="relative h-40 w-full rounded-xl overflow-hidden mb-3.5">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 90vw, 380px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-[#1a1e18]"><a href={`/services/${item.slug}`}>{item.title}</a></h3>
                        <span className="text-sm font-bold text-[#193826] bg-[#edf0e8] px-2.5 py-0.5 rounded-full">
                          {item.price}
                        </span>
                      </div>
                      <p className="blog-detail-muted text-xs mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                      <a
                        href="tel:+918921846831"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#193826] hover:underline underline-offset-4"
                      >
                        <Phone size={13} />
                        <span>Call to Book · +91 89218 46831</span>
                      </a>
                    </div>
                  ))}
                </div>
              </section>

              {/* Previous / Next Article Navigation */}
              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 pt-8 border-t border-[#343d32]/15" aria-label="More articles">
                <Link href={`/blogs/${prevPost.slug}`} className="blog-detail-nav-card">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#666d5e]">
                    <ArrowLeft size={13} />
                    Previous Article
                  </span>
                  <strong className="block text-sm sm:text-base font-bold text-[#1a1e18] mt-1.5">
                    {prevPost.title}
                  </strong>
                </Link>

                <Link href={`/blogs/${nextPost.slug}`} className="blog-detail-nav-card sm:text-right">
                  <span className="inline-flex sm:justify-end items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#666d5e] w-full">
                    Next Article
                    <ArrowRight size={13} />
                  </span>
                  <strong className="block text-sm sm:text-base font-bold text-[#1a1e18] mt-1.5">
                    {nextPost.title}
                  </strong>
                </Link>
              </nav>
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}
