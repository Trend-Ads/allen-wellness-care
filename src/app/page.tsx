import {Services} from "@/components/Services";
import {Navigation,Motion,Treatments} from "@/components/Interactions";
import {Hero,Introduction,ImageBreak,Approach,Gallery,Booking,Footer} from "@/components/Sections";

export default function Home(){
  return <><a className="skip" href="#main">Skip to content</a><Navigation/><main id="main"><Hero/><Introduction/><Treatments/><ImageBreak/><Services/><Approach/><Gallery/><Booking/></main><Footer/><Motion/></>;
}

