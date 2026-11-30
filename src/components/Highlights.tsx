"use client";

import { useEffect, useRef, useState } from "react";

function AnimatedCounter({
  target,
  suffix = "+",
  isK = false,
}: {
  target: number;
  suffix?: string;
  isK?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(isK ? "0.0k" : "0");
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1800;
          const startTime = performance.now();

          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic curve
            const ease = 1 - Math.pow(1 - progress, 3);

            if (isK) {
              if (progress >= 1) {
                setDisplayValue("1k");
              } else {
                const decimal = (ease * 1.0).toFixed(1);
                setDisplayValue(`${decimal}k`);
              }
            } else {
              const current = Math.round(ease * target);
              setDisplayValue(String(current));
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, isK]);

  return (
    <span ref={ref} className="highlight-count-num">
      {displayValue}
      {suffix}
    </span>
  );
}

function SpineMassageIcon() {
  return (
    <svg
      className="highlight-icon"
      viewBox="0 0 54 54"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M27 8c-3 0-5 2.5-5 5.5v3c-6 2-12 6-15 12-1 2 0 4 2 5l3 1c2-3 5-6 9-7" />
      <path d="M27 8c3 0 5 2.5 5 5.5v3c6 2 12 6 15 12 1 2 0 4-2 5l-3 1c-2-3-5-6-9-7" />
      <ellipse cx="27" cy="23" rx="2.2" ry="3.2" fill="currentColor" />
      <ellipse cx="27" cy="31" rx="2.2" ry="3.2" fill="currentColor" />
      <ellipse cx="27" cy="39" rx="2.2" ry="3.2" fill="currentColor" />
      <path d="M18 27c-2 2-3 5-2 8" />
      <path d="M36 27c2 2 3 5 2 8" />
    </svg>
  );
}

function AcupressureIcon() {
  return (
    <svg
      className="highlight-icon"
      viewBox="0 0 54 54"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 14c0 9 4 16 8 22 2 4 4 8 5 11" />
      <path d="M40 14c0 9-4 16-8 22-2 4-4 8-5 11" />
      <path d="M18 11c3 2 6 3 9 3s6-1 9-3" />
      <path d="M27 20v14" strokeWidth="2.2" />
      <path d="M23 25c0-1.8 1.8-3.2 4-3.2s4 1.4 4 3.2v8" />
      <path d="M20 28c0-1.5 1.5-2.5 3-2.5" />
      <path d="M31 28c1.5 0 3 1 3 2.5" />
    </svg>
  );
}

function HerbalPoulticeIcon() {
  return (
    <svg
      className="highlight-icon"
      viewBox="0 0 54 54"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M27 9v7" strokeWidth="2.4" />
      <path d="M23 16h8" strokeWidth="2" />
      <path d="M27 16c-6 0-10 4-10 10 0 4.5 3.5 8 7.5 8.5h5c4-.5 7.5-4 7.5-8.5 0-6-4-10-10-10z" />
      <circle cx="39" cy="32" r="2.5" fill="currentColor" />
      <path d="M39 26v3M39 35v3M33 32h3M42 32h3" />
      <path d="M14 38h26" strokeWidth="2" />
      <path d="M19 38v5M35 38v5" strokeWidth="2" />
    </svg>
  );
}

const highlights = [
  {
    icon: <SpineMassageIcon />,
    target: 500,
    suffix: "+",
    isK: false,
    line1: "Our Spa Sessions",
    line2: "Completed",
    description: "Delivering high-quality, rejuvenation, and complete wellness",
  },
  {
    icon: <AcupressureIcon />,
    target: 25,
    suffix: "+",
    isK: false,
    line1: "personalized Expert",
    line2: "Therapists",
    description: "Delivering high-quality, rejuvenation, and complete wellness",
  },
  {
    icon: <HerbalPoulticeIcon />,
    target: 1000,
    suffix: "+",
    isK: true,
    line1: "Experiences Happy",
    line2: "Clients",
    description: "Delivering high-quality, rejuvenation, and complete wellness",
  },
];

export function KeyHighlights() {
  return (
    <section id="highlights" className="highlights-section section" aria-labelledby="highlights-heading">
      <div className="highlights-container">
        {/* Header */}
        <div className="highlights-header reveal">
          <div className="highlights-chip">
            <span className="highlights-chip-dot" />
            Our Key Fact
          </div>
          <h2 id="highlights-heading" className="highlights-heading">
            Key highlights of our journey
          </h2>
          <p className="highlights-subtitle">
            Our journey is defined by dedication, growth, and a commitment to excellence. Each milestone reflects the trust of our clients and the passion.
          </p>
        </div>

        {/* 3 Milestone Cards */}
        <div className="highlights-grid">
          {highlights.map((item, idx) => (
            <div key={idx} className="highlight-card reveal">
              <div className="highlight-icon-wrap">{item.icon}</div>

              <div className="highlight-stat-row">
                <div className="highlight-number">
                  <AnimatedCounter target={item.target} suffix={item.suffix} isK={item.isK} />
                </div>
                <div className="highlight-label">
                  <span>{item.line1}</span>
                  <span>{item.line2}</span>
                </div>
              </div>

              <div className="highlight-divider" />

              <p className="highlight-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
