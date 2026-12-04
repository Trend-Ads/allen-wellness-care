import type { MetadataRoute } from "next";
import { origin, locationPath } from "@/data/site";
import { treatments } from "@/components/treatment-menu";
import { blogs } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", locationPath, ...treatments.map(t => "/services/" + t.slug), ...blogs.map(b => "/blogs/" + b.slug)];
  return paths.map(path => ({ url: origin + path }));
}
