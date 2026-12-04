import type { Metadata } from "next";

export const origin = "https://www.allenwellnesscare.com";
export const locationPath = "/locations/thrissur";
export const mapsUrl = "https://maps.google.com/?cid=10062365033145507876";
export const homeDescription = "Explore massage treatments at Allen Wellness Care, a spa on MG Road in Thrissur. Compare prices from ₹1,000, find directions and call to book.";
export function pageMetadata(title: string, description: string, path: string, image = "/retreat/hero.webp"): Metadata {
  return {
    title, description, alternates: { canonical: origin + path },
    openGraph: { title, description, url: origin + path, siteName: "Allen Wellness Care", locale: "en_IN", images: [origin + image] },
  };
}
export const spa = {
  "@context": "https://schema.org", "@type": "DaySpa", "@id": origin + "/#spa",
  name: "Allen Wellness Care", url: origin + "/", image: origin + "/retreat/hero.webp",
  telephone: "+918921846831", email: "allenwellnesscare@gmail.com", hasMap: mapsUrl,
  address: { "@type": "PostalAddress", streetAddress: "Second Floor, Marva Arcade Building, Machingal Line, near Rajadhani Hotel, MG Road", addressLocality: "Thrissur", addressRegion: "Kerala", addressCountry: "IN" },
  openingHours: "Mo-Su 10:00-20:00", priceRange: "₹1,000–₹2,500",
};
