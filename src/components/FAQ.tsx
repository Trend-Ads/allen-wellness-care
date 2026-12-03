"use client";

import { useState } from "react";
import Image from "next/image";

const faqs = [
  {
    question: "What should I expect during my first spa visit?",
    answer:
      "During your first visit, our team will welcome you and guide you through the spa facilities. A therapist will briefly discuss your needs and recommend treatments that suit your preferences.",
  },
  {
    question: "Do I need to book an appointment in advance?",
    answer:
      "We recommend booking at least 24 hours in advance to secure your preferred date and therapist. Walk-ins are accommodated based on daily availability.",
  },
  {
    question: "What should I wear during a spa treatment?",
    answer:
      "Wear comfortable, loose clothing. We provide soft organic cotton robes, slippers, and disposable undergarments for your privacy and complete convenience.",
  },
  {
    question: "How early should I arrive for my appointment?",
    answer:
      "Please arrive 15 minutes prior to your scheduled treatment time to enjoy a welcoming herbal tea and complete your personal wellness consultation.",
  },
  {
    question: "Are your spa products natural and safe for the skin?",
    answer:
      "Yes, all our therapeutic oils, creams, and botanical scrubs are 100% organic, cruelty-free, and dermatologically tested for all skin types.",
  },
];

function BrandLogo1() {
  return (
    <div className="trusted-logo-item">
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z" />
      </svg>
      <span>Logoipsum</span>
    </div>
  );
}

function BrandLogo2() {
  return (
    <div className="trusted-logo-item">
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="8" r="3" />
        <circle cx="8" cy="16" r="3" />
        <circle cx="16" cy="16" r="3" />
      </svg>
      <span>Logoipsum</span>
    </div>
  );
}

function BrandLogo3() {
  return (
    <div className="trusted-logo-item">
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6a6 6 0 0 0 0 12V6z" fill="#f7f5ee" />
      </svg>
      <span>Logoipsum</span>
    </div>
  );
}

function BrandLogo4() {
  return (
    <div className="trusted-logo-item">
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="9" />
        <path d="M13 6l-4 7h4l-2 5 6-8h-4z" fill="#f7f5ee" />
      </svg>
      <span>Logoipsum</span>
    </div>
  );
}

function BrandLogo5() {
  return (
    <div className="trusted-logo-item">
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 4l2.5 4.5L19 11l-3.5 3.5L16 19l-4-2-4 2 .5-4.5L5 11l4.5-2.5z" />
      </svg>
      <span>Logoipsum</span>
    </div>
  );
}

export function FAQ() {
  // First item open by default as shown in the screenshot
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(current => (current === idx ? null : idx));
  };

  return (
    <section id="faq" className="faq-section section" aria-labelledby="faq-heading">
      <div className="faq-container">
        {/* Main 2-column FAQ layout */}
        <div className="faq-grid">
          {/* Left Column: Heading + Description + Photo */}
          <div className="faq-left reveal">
            <div className="faq-chip">
              <span className="faq-chip-dot" />
              Frequently Asked Questions
            </div>

            <h2 id="faq-heading" className="faq-heading">
              Everything you need to know before experience
            </h2>

            <p className="faq-lead">
              Find clear answers to common questions about our services, treatments, and booking process so you can feel fully prepared and relaxed.
            </p>

            <div className="faq-photo-wrap">
              <Image
                src="/retreat/blog-massage.jpg"
                alt="Female spa therapist gently massaging a relaxed male guest's shoulders and upper back"
                fill
                sizes="(max-width: 768px) 90vw, 44vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="faq-right reveal">
            <div className="faq-accordion">
              {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={idx} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      className="faq-trigger"
                      onClick={() => toggle(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                    >
                      <span className="faq-question-text">{faq.question}</span>
                      <span className={`faq-toggle-icon ${isOpen ? "is-open" : ""}`} aria-hidden="true">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={`faq-answer-${idx}`}
                      className={`faq-answer-wrapper ${isOpen ? "is-open" : ""}`}
                    >
                      <div className="faq-answer-inner">
                        <p className="faq-answer-text">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Trusted By Banner */}
        <div className="trusted-section reveal">
          <div className="trusted-header">
            <span className="trusted-line" />
            <span className="trusted-title">Trusted by Clients Who Value Relaxation</span>
            <span className="trusted-line" />
          </div>

          <div className="trusted-logos-row">
            <BrandLogo1 />
            <BrandLogo2 />
            <BrandLogo3 />
            <BrandLogo4 />
            <BrandLogo5 />
          </div>
        </div>
      </div>
    </section>
  );
}
