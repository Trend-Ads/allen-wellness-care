"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { treatments } from "./treatment-menu";

const sampleReviews = [
  { id: "anjali", treatmentId: "normal-massage", name: "Anjali Menon", initials: "AM", quote: "The pressure was gentle and the pace was just right. I felt much more relaxed by the end." },
  { id: "nikhil", treatmentId: "deep-tissue", name: "Nikhil Varghese", initials: "NV", quote: "I asked for extra attention around my shoulders. The therapist checked the pressure and adjusted it when I asked." },
  { id: "fathima", treatmentId: "butterfly-massage", name: "Fathima Rasheed", initials: "FR", quote: "It was my first four-hand massage. Both therapists kept the same rhythm throughout, which made it easy to relax." },
  { id: "priya", treatmentId: "scrub-and-oil", name: "Priya Nair", initials: "PN", quote: "I liked having the scrub and oil massage in one visit. My skin felt soft afterwards." },
  { id: "meera", treatmentId: "normal-massage", name: "Meera Suresh", initials: "MS", quote: "I wanted a gentle massage after a long week. The session felt calm and unhurried." },
  { id: "daniel", treatmentId: "deep-tissue", name: "Daniel Brooks", initials: "DB", quote: "The firmer pressure was what I was looking for, especially around my upper back." },
].map((review) => ({
  ...review,
  treatment: treatments.find(({ id }) => id === review.treatmentId)?.title,
}));

const flowingReviews = [...sampleReviews, ...sampleReviews];

export function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="testimonials" className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="testimonials-header reveal">
        <div className="testimonials-header-left">
          <h2 id="testimonials-heading" className="testimonials-heading">Sample guest reviews</h2>
        </div>
        <button
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          className="testimonials-flow-toggle"
          aria-pressed={isPaused}
        >
          {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          {isPaused ? "Resume reviews" : "Pause reviews"}
        </button>
      </div>

      <div className="testimonials-marquee-viewport" tabIndex={0} aria-label="Sample guest reviews">
        <div className={`testimonials-marquee-track ${isPaused ? "is-paused" : ""}`}>
          {flowingReviews.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className="testimonial-flow-card"
              aria-hidden={index >= sampleReviews.length}
            >
              <div className="testimonial-card-top">
                <span className="testimonial-treatment-tag">{review.treatment}</span>
              </div>
              <p className="testimonial-flow-quote">&ldquo;{review.quote}&rdquo;</p>
              <div className="testimonial-flow-footer">
                <span className="testimonial-flow-avatar" aria-hidden="true">{review.initials}</span>
                <strong className="testimonial-flow-name">{review.name}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
