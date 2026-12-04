import { ContactDetails } from "@/components/ContactDetails";
import { VisitPage } from "@/components/VisitPage";
import { JsonLd } from "@/components/JsonLd";
import { locationPath, mapsUrl, pageMetadata, spa } from "@/data/site";

export const metadata = pageMetadata("MG Road Spa Location & Directions | Allen Wellness Care, Thrissur",
  "Find Allen Wellness Care on the second floor of Marva Arcade near Rajadhani Hotel, MG Road, Thrissur. Get directions, daily opening hours and booking numbers.", locationPath);

export default function ThrissurLocation() {
  return <VisitPage>
    <JsonLd data={spa} />
    <h1>Visit our spa on MG Road, Thrissur</h1>
    <p>Look for Marva Arcade on Machingal Line near Rajadhani Hotel. Allen Wellness Care is on the second floor.</p>
    <h2>Hours and directions</h2>
    <p>Open every day from 10 am to 8 pm. Call ahead to check availability for your preferred treatment.</p>
    <ContactDetails />
    <a href={mapsUrl}>Open directions in Google Maps ↗</a>
  </VisitPage>;
}
