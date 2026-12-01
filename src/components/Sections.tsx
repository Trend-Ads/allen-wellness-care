import {ContactDetails} from "./ContactDetails";
import Image, {getImageProps} from "next/image";
import {ArrowDown,ArrowRight,ArrowUpRight} from "lucide-react";
import {Brand,LinkButton,links,Photo} from "./ui";
import {Enquiry} from "./Interactions";

function HeroBackground() {
  const common = {
    alt: "Sunlit stone arches overlooking a quiet pool and tropical greenery",
    sizes: "100vw",
    fill: true,
    loading: "eager" as const,
    fetchPriority: "high" as const,
    className: "object-cover",
  };
  const {props: mobile} = getImageProps({...common, src: "/retreat/hero-mobile.webp"});
  const {props: desktop} = getImageProps({...common, src: "/retreat/hero.webp"});

  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={mobile.srcSet} sizes={mobile.sizes}/>
      <img {...desktop} alt={common.alt}/>
    </picture>
  );
}

export function Hero(){return <section className="hero" id="home"><div className="hero-photo"><HeroBackground/></div><div className="hero-inner"><span className="label"><b/> Spa & wellness</span><h1><span><span className="headline-line">Find your space</span></span><span><i className="headline-line">to simply be.</i></span></h1><p className="hero-copy">An invitation to slow down, reconnect, and experience wellness at your own pace.</p><div className="hero-actions"><LinkButton href="#experience" light>Explore Our Experience</LinkButton><a className="text-link" href="#about">Discover Wellness <ArrowRight size={15}/></a></div></div><a className="scroll-note" href="#about"><ArrowDown size={15}/> Scroll to explore</a></section>}
export function Introduction(){
  return (
    <section id="about" className="about-section section" aria-labelledby="about-heading">
      <div className="about-grid">
        {/* Left: Arched Image Composition with floating card */}
        <div className="about-visual reveal">
          <div className="about-arch-frame">
            <Image
              src="/retreat/massage.webp"
              alt="Peaceful spa wellness and therapy atmosphere"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="about-floating-card">
            <div className="about-card-photo">
              <Image
                src="/retreat/scrub-oil-massage.webp"
                alt="Body scrub and massage oil"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
            <span className="about-card-text">25+ Years Experience</span>
          </div>
        </div>

        {/* Right: Content details */}
        <div className="about-content reveal">
          <div className="about-chip">
            <span className="about-chip-dot" />
            About Us
          </div>

          <h2 id="about-heading" className="about-heading">
            Your journey to relaxation begins here
          </h2>

          <p className="about-description">
            Welcome to a place where relaxation, healing, and beauty come together. At our spa, we believe that wellness is not just a luxury, it&apos;s an essential part of a balanced life. Our goal is to provide a peaceful escape where you can step away from the stresses of daily life and reconnect with your inner calm.
          </p>

          <div className="about-features">
            <div className="about-feature-item">
              <svg className="about-asterisk" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
              </svg>
              <span>Classic &amp; Deep Tissue Massage</span>
            </div>
            <div className="about-feature-item">
              <svg className="about-asterisk" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
              </svg>
              <span>Four-Hand Butterfly &amp; Scrub Treatments</span>
            </div>
          </div>

          <div className="about-footer-row">
            <a href="#services" className="about-cta-btn">
              <span className="about-cta-arrow">
                <ArrowUpRight size={17} strokeWidth={2.4} />
              </span>
              <span>More About Us</span>
            </a>

            <div className="about-divider" aria-hidden="true" />

            <div className="about-contact-col">
              <a href="tel:+918921846831" className="about-phone-link">
                <div className="about-phone-badge">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <span className="about-contact-label">Need Any Help?</span>
                  <strong className="about-phone-num">+91 89218 46831</strong>
                </div>
              </a>

              <div className="about-founder-box">
                <div className="about-avatar-wrap">
                  <svg viewBox="0 0 80 80" className="w-full h-full object-cover" fill="none">
                    <circle cx="40" cy="40" r="40" fill="#e88952"/>
                    <path d="M40 46c-16 0-28 10-28 26v8h56v-8c0-16-12-26-28-26z" fill="#343d32"/>
                    <circle cx="40" cy="30" r="16" fill="#f8d3b8"/>
                    <path d="M25 28c0-10 7-18 17-18s17 8 17 18c0 4-1 9-3 12-3-8-8-12-14-12s-11 4-14 12c-2-3-3-8-3-12z" fill="#4a2e18"/>
                    <path d="M33 34c1.5 2 4.5 2 6 0" stroke="#8c4b28" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="34" cy="28" r="2" fill="#343d32"/>
                    <circle cx="44" cy="28" r="2" fill="#343d32"/>
                    <path d="M37 38c2 1.5 4 1.5 6 0" stroke="#c45c38" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <strong className="about-founder-name">Leslie Alexander</strong>
                  <span className="about-founder-role">Co Founder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Approach(){return <section className="approach section"><div className="reveal"><span className="label">The Allen approach</span><h2>Care in the<br/><i>small things.</i></h2></div><dl>{[["Time","A slower rhythm gives you space to notice what feels right today."],["Attention","Personal care begins with a simple question: what do you need from this moment?"],["Simplicity","Warm light, natural textures and room to breathe shape our vision of wellbeing."]].map(([title,body])=><div className="reveal" key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl></section>}
export function Gallery(){return <section id="experience" className="gallery section"><span className="label">The atmosphere</span><h2 className="reveal">Between light <i>and stillness.</i></h2><div className="gallery-pair">{[[4,"Filtered light","Bamboo shadows dancing across plaster"],[5,"A quiet corner","Linen and a woven lounge chair in the courtyard"]].map(([id,title,alt])=><figure key={id}><div className="photo-reveal"><Photo id={id} alt={String(alt)} sizes="(max-width:700px) 85vw, 50vw"/></div><figcaption>{title}</figcaption></figure>)}</div></section>}
export function Booking(){return <section id="booking" className="booking section"><Image src="/allen-buddha.png" alt="" width={66} height={66}/><h2 className="reveal">Your moment of wellness<br/><i>starts here.</i></h2><p>Step away from the everyday. Make a little time for yourself.</p><div className="hero-actions"><Enquiry/><a className="text-link" href="#contact">Get in Touch <ArrowRight size={16}/></a></div></section>}
export function Footer(){return <footer id="contact"><div className="footer-grid"><div><Brand/><p>Space for stillness and personal care.</p></div><nav aria-label="Footer navigation">{links.slice(0,-1).map(([name,id])=><a key={id} href={"#"+id}>{name}</a>)}</nav><div><span className="label">Contact</span><ContactDetails/></div></div><div className="legal">© Allen Wellness Care <a href="#home">Back to top ↑</a></div></footer>}

