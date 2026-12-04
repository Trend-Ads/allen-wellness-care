import { MapPin, Phone } from "lucide-react";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3728.611015829672!2d76.20774760738516!3d10.524034764840188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7eff8a6fd43dd%3A0x8ba4b3af58f32024!2sAllen%20Wellness%20Care!5e1!3m2!1sen!2sin!4v1796282379411!5m2!1sen!2sin";

export function LocationMap() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#f4f1ea] px-[var(--pad)] pt-14 sm:pt-20 pb-4"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="contact-chip">
              <span className="contact-chip-dot" />
              Find Us
            </div>
            <h2
              id="location-heading"
              className="!font-['DM_Sans',sans-serif] !text-[clamp(30px,3.8vw,48px)] !font-bold !leading-[1.1] !tracking-[-0.035em] text-[#1a1e18] m-0"
            >
              Visit our spa on MG Road, Thrissur
            </h2>
            <p className="mt-3 text-[15px] text-[#555b4e] flex items-start gap-2 !max-w-none">
              <MapPin size={16} className="text-[#193826] shrink-0 mt-1" aria-hidden="true" />
              <span>
                Allen Wellness Care, Second Floor, Marva Arcade Building, Machingal Line, near Rajadhani Hotel, MG Road, Thrissur · Monday – Sunday, 10:00 AM – 8:00 PM
              </span>
            </p>
            <a className="underline" href="/locations/thrissur">Directions and visitor information</a>
          </div>

          <a href="tel:+918921846831" className="services-cta-btn shrink-0 w-fit">
            <span className="services-cta-arrow">
              <Phone size={15} strokeWidth={2.3} />
            </span>
            <span>Call to Book · +91 89218 46831</span>
          </a>
        </div>

        <div className="reveal rounded-[28px] overflow-hidden bg-white p-2 sm:p-3 shadow-[0_20px_48px_-12px_rgba(30,38,28,0.1)] border border-[#343d32]/10">
          <iframe
            src={MAP_EMBED_URL}
            title="Allen Wellness Care location on Google Maps"
            width="600"
            height="450"
            className="w-full h-[360px] sm:h-[450px] rounded-[20px] border-0 block"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
