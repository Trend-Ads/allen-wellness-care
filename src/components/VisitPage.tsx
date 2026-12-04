import Link from "next/link";
import { Navigation } from "./Interactions";
import { Footer } from "./Sections";
import { treatments } from "./treatment-menu";

export function VisitPage({children}: {children: React.ReactNode}) {
  return <>
    <Navigation forceSolid />
    <main className="visit-page">
      <Link href="/">Allen Wellness Care</Link>
      {children}
      <h2>Compare treatments</h2>
      <ul>{treatments.map(service => <li key={service.id}>
        <Link href={`/services/${service.slug}`}>{service.title}</Link> · {service.price}
      </li>)}</ul>
    </main>
    <Footer />
  </>;
}
