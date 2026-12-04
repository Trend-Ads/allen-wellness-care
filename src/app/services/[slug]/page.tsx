import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { treatments } from "@/components/treatment-menu";
import { JsonLd } from "@/components/JsonLd";
import { VisitPage } from "@/components/VisitPage";
import { locationPath, origin, pageMetadata } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return treatments.map(({ slug }) => ({ slug }));
}
async function getTreatment(params: Props["params"]) {
  const { slug } = await params;
  return treatments.find(treatment => treatment.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const t = await getTreatment(params);
  return pageMetadata(`${t.title} in Thrissur | Allen Wellness Care`,
    `${t.description} ${t.price} at Allen Wellness Care on MG Road, Thrissur.`, `/services/${t.slug}`, t.carouselPhoto.src);
}
export default async function ServicePage({ params }: Props) {
  const t = await getTreatment(params);
  const url = origin + "/services/" + t.slug;
  return <VisitPage>
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", url, name: t.title,
      description: t.description, serviceType: t.category, areaServed: "Thrissur",
      provider: { "@id": origin + "/#spa" },
      offers: { "@type": "Offer", url, priceCurrency: "INR", price: t.price.replace(/\D/g, "") }
    }} />
    <h1>{t.title} in Thrissur</h1>
    <p>{t.description}</p>
    <Image src={t.carouselPhoto.src} alt={t.carouselPhoto.alt} width={960} height={640}
      sizes="(max-width: 800px) 90vw, 740px" className="visit-photo" />
    <h2>Price and booking</h2>
    <p>{t.price} · {t.detail}{t.duration && ` · ${t.duration}`}</p>
    <p>Call <a href="tel:+918921846831">+91 89218 46831</a> to arrange your session. Find us at <Link href={locationPath}>Marva Arcade on MG Road, Thrissur</Link>.</p>
  </VisitPage>;
}
