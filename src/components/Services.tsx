import { Photo } from "./ui";

const services = [
  {
    image: "massage",
    title: "Full Body Massage",
    description: "Gentle pressure and unhurried movement for a moment of rest.",
    alt: "A therapist working across a linen-draped guest’s shoulder",
  },
  {
    image: "1",
    title: "Deep Tissue Massage",
    description: "A focused massage with firm pressure.",
    alt: "Folded linen on a teak bench",
  },
  {
    image: "aroma",
    title: "Aromatherapy Massage",
    description: "Fragrant oils and botanicals explored through scent.",
    alt: "Amber oil bottle with jasmine flowers and vetiver on stone",
  },
];

function ServiceFeature({ service }: { service: (typeof services)[number] }) {
  return (
    <article>
      <div className="service-photo photo-reveal">
        <Photo id={service.image} alt={service.alt} sizes="(max-width:700px) 90vw, 28vw" />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="services section" aria-labelledby="services-heading">
      <div className="section-head reveal">
        <span className="label">Signature therapies</span>
        <h2 id="services-heading">Wellness <i>services.</i></h2>
        <p>Choose a full-body treatment or focus on the areas that need more attention.</p>
      </div>
      <div className="service-features">
        {services.map(service => <ServiceFeature key={service.image} service={service} />)}
      </div>
      <ul className="focused-services"><li>Back &amp; Shoulder Massage</li><li>Foot Reflexology</li></ul>
    </section>
  );
}
