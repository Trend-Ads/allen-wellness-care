"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { Phone } from "lucide-react";

import { treatments as services } from "./treatment-menu";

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

  // Card sizing based on viewport (compact 3-card showcase on desktop with generous left/right space)
  const cardGap = containerWidth < 600 ? 16 : 22;
  const cardWidth =
    containerWidth < 600
      ? Math.min(containerWidth * 0.72, 240)
      : containerWidth < 760
      ? 225
      : Math.min(245, Math.floor((containerWidth - cardGap * 2 - 20) / 3));
  const step = cardWidth + cardGap;

  // Next / Prev slide handlers
  const nextSlide = useCallback(() => {
    setIndex(prev => Math.min(prev + 1, services.length * 2));
  }, []);

  const prevSlide = useCallback(() => {
    setIndex(prev => Math.max(prev - 1, services.length - 1));
  }, []);

  // Auto-play sliding interval ("moving too")
  useEffect(() => {
    if (isPaused || isDragging) return;
    const interval = setInterval(() => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) nextSlide();
    }, 3600);
    return () => clearInterval(interval);
  }, [isPaused, isDragging, nextSlide]);

  // Seamless wrap-around after transition
  useEffect(() => {
    const track = trackRef.current;
    if (!track || (index >= services.length && index < services.length * 2)) return;

    const wrap = () => {
      setIndex(services.length + ((index % services.length) + services.length) % services.length);
    };
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === track && event.propertyName === "transform") wrap();
    };
    const fallback = setTimeout(wrap, 690);
    track.addEventListener("transitionend", handleTransitionEnd);
    return () => {
      clearTimeout(fallback);
      track.removeEventListener("transitionend", handleTransitionEnd);
    };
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
              Massage &amp; body care
            </h2>
          </div>

          <div className="services-header-right">
            <p className="services-lead">
              Choose a gentle massage, firmer pressure, or a scrub followed by an oil massage.
            </p>
            <a href="tel:+918921846831" className="services-cta-btn">
              <span className="services-cta-arrow">
                <Phone size={16} strokeWidth={2.3} />
              </span>
              <span>Call to Book · +91 89218 46831</span>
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
                    src={service.carouselPhoto.src}
                    alt={service.carouselPhoto.alt}
                    fill
                    sizes="(max-width: 600px) 72vw, 245px"
                    className="object-cover"
                    priority={i >= services.length - 1 && i <= services.length + 2}
                  />

                  <div className={`stadium-overlay ${isActive ? "is-active" : ""}`}>
                    <h3 className="stadium-title">{service.title}</h3>
                    <p className="stadium-price">{service.price}</p>
                    <p className="stadium-detail">{service.duration ?? service.detail}</p>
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
