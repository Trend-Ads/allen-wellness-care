import { treatments } from "@/components/treatment-menu";
import { origin, locationPath } from "@/data/site";


export function GET() {
  const text = [
    "# Allen Wellness Care",
    "> Day spa in Marva Arcade on MG Road, Thrissur, Kerala.",
    "", "## Visit",
    `- [Location, hours and booking](${origin}${locationPath})`,
    "", "## Treatments",
    ...treatments.map(t => `- [${t.title}](${origin}/services/${t.slug}): ${t.price}. ${t.description}`),
  ].join("\n");
  return new Response(text + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
