import { mapsUrl } from "@/data/site";

export function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="testimonials-header">
        <div>
          <h2 id="testimonials-heading" className="testimonials-heading">Guest reviews</h2>
          <p className="mt-4">Read guest experiences on Google Maps. After your visit, open the Reviews tab on our listing to share how your treatment felt.</p>
        </div>
        <a className="services-cta-btn" href={mapsUrl}>Visit our Google Maps listing ↗</a>
      </div>
    </section>
  );
}
