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

export default function Home(){
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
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


