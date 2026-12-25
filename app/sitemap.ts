import { origin, nav } from "@/lib/profile";
import { projects } from "@/lib/projects";
export default function sitemap() {
  return [
    ...nav.map(([, url]) => url),
    "/contact",
    ...projects.map((p) => "/work/" + p.slug),
  ].map((url) => ({ url: origin + url }));
}
