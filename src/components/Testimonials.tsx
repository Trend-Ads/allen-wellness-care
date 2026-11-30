"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote:
      "The hot stone therapy was one of the most relaxing experiences I've ever had. The staff made sure I was comfortable throughout the session and the botanical oils left my skin feeling completely renewed.",
    name: "Brooklyn Simmons",
    role: "Wellness Client",
    avatar: "/retreat/facial.webp",
  },
  {
    id: 2,
    quote:
      "From the moment you step through the doors, a wave of serenity washes over you. The personalized aromatherapy massage relieved months of accumulated shoulder tension.",
    name: "Eleanor Vance",
    role: "Regular Guest",
    avatar: "/retreat/massage.webp",
  },
  {
    id: 3,
    quote:
      "A truly transformative afternoon. The therapeutic deep tissue treatment combined with unhurried care created a sanctuary I will definitely be returning to regularly.",
    name: "Marcus Chen",
    role: "Wellness Client",
    avatar: "/retreat/aroma.webp",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex(current => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  const next = () => {
    setIndex(current => (current === testimonials.length - 1 ? 0 : current + 1));
  };

  const current = testimonials[index];

  return (
    <section id="testimonials" className="testimonials-section section" aria-labelledby="testimonials-heading">
      <div className="testimonials-container reveal">
        {/* Full-width atmospheric background photo */}
        <div className="testimonials-bg">
          <Image
            src="/retreat/facial.webp"
            alt="Spa guest enjoying relaxing treatment"
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div className="testimonials-gradient-overlay" />
        </div>

        {/* Content on the right */}
        <div className="testimonials-content">
          <div className="testimonials-chip">
            <span className="testimonials-chip-dot" />
            Testimonials
          </div>

          <h2 id="testimonials-heading" className="testimonials-heading">
            What our client say about their spa experience
          </h2>

          {/* 5-Star Rating */}
          <div className="testimonials-stars" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#ffffff" stroke="none" />
            ))}
          </div>

          {/* Quote */}
          <p className="testimonials-quote" key={current.id}>
            &ldquo;{current.quote}&rdquo;
          </p>

          {/* Client Info + Navigation Arrows */}
          <div className="testimonials-footer">
            <div className="testimonials-author">
              <div className="testimonials-avatar">
                <Image
                  src={current.avatar}
                  alt={current.name}
                  fill
                  sizes="50px"
                  className="object-cover"
                />
              </div>
              <div>
                <strong className="testimonials-name">{current.name}</strong>
                <span className="testimonials-role">{current.role}</span>
              </div>
            </div>

            <div className="testimonials-nav">
              <button
                className="testimonials-nav-btn"
                onClick={prev}
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={18} strokeWidth={2.2} />
              </button>
              <button
                className="testimonials-nav-btn"
                onClick={next}
                aria-label="Next testimonial"
              >
                <ArrowRight size={18} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
