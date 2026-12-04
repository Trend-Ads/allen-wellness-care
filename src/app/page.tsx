import {Services} from "@/components/Services";
import {Navigation,Motion} from "@/components/Interactions";
import {Hero,Footer} from "@/components/Sections";
import {InteractiveAppSection} from "@/components/InteractiveAppSection";
import {KeyHighlights} from "@/components/Highlights";
import {Testimonials} from "@/components/Testimonials";
import {FAQ} from "@/components/FAQ";
import {BlogSection} from "@/components/BlogSection";
import {LocationMap} from "@/components/LocationMap";
import {ContactBooking} from "@/components/ContactSection";

import { homeDescription, pageMetadata, spa } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata("Spa in Thrissur | Massage on MG Road | Allen Wellness Care", homeDescription, "/");

export default function Home(){
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <JsonLd data={spa}/>
      <Navigation/>
      <main id="main">
        <Hero/>
        <InteractiveAppSection/>
        <Services/>
        <KeyHighlights/>
        <Testimonials/>
        <FAQ/>
        <BlogSection/>
        <LocationMap/>
        <ContactBooking/>
      </main>
      <Footer/>
      <Motion/>
    </>
  );
}


