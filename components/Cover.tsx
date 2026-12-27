import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import ScreenViewer from "./ScreenViewer";

const originals: Record<string, [number, number, string]> = {
  "visionops-ai": [1440, 860, "Classroom occupancy and current sessions"],
  hrms: [1280, 800, "Check-in history and session durations"],
  "justice-ai": [1280, 800, "Legal assistance options and issue form"],
  "road-damage": [1280, 800, "Road image upload for damage detection"],
  "code-review": [1440, 900, "Code changes and review findings"],
  prepmaster: [1024, 392, "Interview practice landing page"],
  anihealth: [1894, 925, "Animal health assessment form"],
  "image-classifier": [1120, 620, "Streamlit model setup screen"],
};

const colors: Record<string, number> = {
  "market-intelligence-os": 0,
  tenderos: 1,
  "enterprise-erp": 3,
  "sales-os": 2,
};
function screen(slug: string) {
  const [width, height, description] = originals[slug] ?? [
    1280,
    800,
    "Overview",
  ];
  return { src: "/screens/" + slug + ".webp", width, height, description };
}
export function Cover({ slug, featured }: { slug: string; featured: boolean }) {
  const { src, width, height } = screen(slug);
  return (
    <div
      aria-hidden="true"
      className={"cover tone" + (colors[slug] ?? slug.length % 3)}
    >
      <Image
        src={src}
        width={width}
        height={height}
        alt=""
        loading={featured ? "eager" : "lazy"}
        sizes={
          featured
            ? "(max-width: 740px) 40vw, (max-width: 930px) 11vw, (max-width: 1250px) 20vw, 245px"
            : "(max-width: 540px) 76vw, (max-width: 930px) 37vw, (max-width: 1250px) 25vw, 330px"
        }
      />
      <span>
        <ArrowUpRight size={19} />
      </span>
    </div>
  );
}

export function ProjectScreen({ project }: { project: Project }) {
  const { name, slug, kind, focus } = project;
  const { src, width, height, description } = screen(slug);
  const caption = originals[slug]
    ? "Original interface · Demo view"
    : slug === "enterprise-erp" || kind === "Personal"
      ? "Design concept · Sample data"
      : "Recreated interface · Sample data";
  return (
    <ScreenViewer
      name={name}
      src={src}
      width={width}
      height={height}
      caption={caption}
      alt={name + " — " + (originals[slug] ? description : focus + " overview")}
    />
  );
}
