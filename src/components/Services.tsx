"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: "massage",
    title: "Massage Therapy",
    image: "/retreat/massage.webp",
    alt: "Relaxing massage therapy session with gentle pressure and linen",
    description: "Relax your body and release built-up stress with soothing, therapeutic techniques promote deep relaxation.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 10c-5.5 0-10 4.2-10 9.8 0 3.2 1.5 6 3.8 7.8.8.6 1.4 1.5 1.5 2.5l.7 5.9h8l.7-5.9c.1-1 .7-1.9 1.5-2.5 2.3-1.8 3.8-4.6 3.8-7.8 0-5.6-4.5-9.8-10-9.8z"/>
        <path d="M19 7.5c1.5-2.2 4.5-3.5 7.5-3 2.5.4 4.5 2 5.5 4.5"/>
        <path d="M14 15c-2.5-.5-5-2-5.5-4.5"/>
        <path d="M34 15c2.5-.5 5-2 5.5-4.5"/>
        <path d="M21 21a3 3 0 0 0 6 0"/>
      </svg>
    ),
  },
  {
    id: "facial",
    title: "Facial Treatments",
    image: "/retreat/facial.webp",
    alt: "Revitalizing facial therapy with warm gentle illumination",
    description: "Nourishing botanicals and revitalizing techniques designed to cleanse, restore, and illuminate your skin.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8c-7.2 0-12 5.5-12 13s5 15 12 19c7-4 12-11.5 12-19S31.2 8 24 8z"/>
        <path d="M18 20c1.5-1 3.5-1 5 0"/>
        <path d="M25 20c1.5-1 3.5-1 5 0"/>
        <path d="M21 28c1.5 1.2 4.5 1.2 6 0"/>
        <path d="M24 22v3"/>
        <circle cx="36" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="12" cy="14" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: "aroma",
    title: "Aromatherapy Rituals",
    image: "/retreat/aroma.webp",
    alt: "Hand-blended fragrant botanical oils with jasmine on stone",
    description: "Pure essential oils and unhurried rhythmic touch to calm the nervous system and rebalance senses.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 6c0 0-9 10-9 17a9 9 0 0 0 18 0c0-7-9-17-9-17z"/>
        <path d="M24 16v10"/>
        <path d="M21 22a3 3 0 0 0 3-3"/>
        <path d="M15 37c2.5 3 5.5 4 9 4s6.5-1 9-4"/>
      </svg>
    ),
  },
  {
    id: "deep-tissue",
    title: "Deep Tissue Healing",
    image: "/retreat/1.webp",
    alt: "Peaceful teakwood and linen therapy suite for deep recovery",
    description: "Targeted, intentional pressure addressing chronic tension in deeper muscle layers for lasting ease.",
    icon: (
      <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="24" r="14"/>
        <path d="M24 14v20"/>
        <path d="M17 19l14 10"/>
        <path d="M17 29l14-10"/>
      </svg>
    ),
  },
];

// Tripled list for seamless infinite looping
const extendedServices = [...services, ...services, ...services];

export function Services() {
  const [index, setIndex] = useState(services.length); // Start in middle set
  const [isPaused, setIsPaused] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Measure container dimensions
  useEffect(() => {
    function measure() {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    }
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Card sizing based on viewport
  const cardWidth = containerWidth < 600 ? Math.min(containerWidth * 0.78, 300) : containerWidth < 900 ? 310 : 350;
  const cardGap = containerWidth < 600 ? 16 : 28;
  const step = cardWidth + cardGap;

  // Next / Prev slide handlers
  const nextSlide = useCallback(() => {
    setIndex(prev => prev + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setIndex(prev => prev - 1);
  }, []);

  // Auto-play sliding interval ("moving too")
  useEffect(() => {
    if (isPaused || isDragging) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 3600);
    return () => clearInterval(interval);
  }, [isPaused, isDragging, nextSlide]);

  // Seamless wrap-around after transition
  useEffect(() => {
    const handleTransitionEnd = () => {
      if (index >= services.length * 2) {
        setIndex(index - services.length);
      } else if (index < services.length) {
        setIndex(index + services.length);
      }
    };

    const track = trackRef.current;
    if (track) {
      track.addEventListener("transitionend", handleTransitionEnd);
      return () => track.removeEventListener("transitionend", handleTransitionEnd);
    }
  }, [index]);

  // Touch / Pointer Drag Handlers
  const handlePointerDown = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setDragOffset(0);
  };

  const handlePointerMove = (clientX: number) => {
    if (!isDragging) return;
    setDragOffset(clientX - startX);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -45) {
      nextSlide();
    } else if (dragOffset > 45) {
      prevSlide();
    }
    setDragOffset(0);
  };

  // Center alignment: translateX puts active card in the center of container
  const centerTranslate = containerWidth / 2 - (index * step + cardWidth / 2) + dragOffset;
  const activeDot = ((index % services.length) + services.length) % services.length;

  return (
    <section id="services" className="services-section" aria-labelledby="services-heading">
      <div className="services-container">
        {/* Header matching screenshot */}
        <div className="services-header reveal">
          <div className="services-header-left">
            <div className="services-chip">
              <span className="services-chip-dot" />
              Our Services
            </div>
            <h2 id="services-heading" className="services-heading">
              Discover our luxurious spa and wellness services
            </h2>
          </div>

          <div className="services-header-right">
            <p className="services-lead">
              From soothing massages to revitalizing facial treatments, our services are designed to enhance relaxation, promote healthy skin, and improve overall well-being.
            </p>
            <a href="#booking" className="services-cta-btn">
              <span className="services-cta-arrow">
                <ArrowUpRight size={17} strokeWidth={2.4} />
              </span>
              <span>View All Services</span>
            </a>
          </div>
        </div>

        {/* Stadium Moving Carousel */}
        <div
          ref={containerRef}
          className="services-carousel-viewport"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            if (isDragging) handlePointerUp();
          }}
          onTouchStart={e => handlePointerDown(e.touches[0].clientX)}
          onTouchMove={e => handlePointerMove(e.touches[0].clientX)}
          onTouchEnd={handlePointerUp}
          onMouseDown={e => handlePointerDown(e.clientX)}
          onMouseMove={e => handlePointerMove(e.clientX)}
          onMouseUp={handlePointerUp}
        >
          <div
            ref={trackRef}
            className="services-carousel-track"
            style={{
              transform: `translate3d(${centerTranslate}px, 0, 0)`,
              transition: isDragging ? "none" : "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {extendedServices.map((service, i) => {
              const isActive = i === index;
              return (
                <div
                  key={`${service.id}-${i}`}
                  className={`service-stadium-card ${isActive ? "is-active" : ""}`}
                  style={{ width: cardWidth, marginRight: cardGap }}
                  onClick={() => {
                    if (Math.abs(dragOffset) < 10) setIndex(i);
                  }}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 80vw, 380px"
                    className="object-cover"
                    priority={i >= services.length - 1 && i <= services.length + 2}
                  />

                  {/* Dark gradient overlay with line-art icon and copy on active card or hover */}
                  <div className={`stadium-overlay ${isActive ? "is-active" : ""}`}>
                    <div className="stadium-icon">{service.icon}</div>
                    <h3 className="stadium-title">{service.title}</h3>
                    <p className="stadium-desc">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Pagination Dots matching screenshot (• • ▬ •) */}
        <div className="services-pagination" aria-label="Services carousel navigation">
          {services.map((item, dotIdx) => (
            <button
              key={item.id}
              className={`services-dot ${dotIdx === activeDot ? "is-active" : ""}`}
              onClick={() => {
                const diff = dotIdx - activeDot;
                setIndex(prev => prev + diff);
              }}
              aria-label={`Go to slide ${dotIdx + 1}: ${item.title}`}
              aria-current={dotIdx === activeDot ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
