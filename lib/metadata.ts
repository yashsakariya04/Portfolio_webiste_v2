import type { Metadata } from "next";
import { origin, profile } from "./profile";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonical = new URL(path, origin).href;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title: path === "/" ? title : `${title} | ${profile.name}`,
      description,
      url: canonical,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Yash Sakariya, AI Solution Architect and Forward Deployed Engineer",
        },
      ],
    },
  };
}
