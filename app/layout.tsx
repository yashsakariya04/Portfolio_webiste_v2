import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile, origin } from "@/lib/profile";
import Guide from "@/components/Guide";
import Header from "@/components/Header";
import { Footer } from "@/components/Shared";
import "./style.css";
const geist = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});
const description =
  "Yash Sakariya, AI Solution Architect and Forward Deployed Engineer in Gujarat, India. Explore production AI agents, retrieval systems and backend engineering projects.";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default:
      "Yash Sakariya | AI Solution Architect & Forward Deployed Engineer",
    template: "%s | Yash Sakariya",
  },
  description,
  openGraph: {
    title: "Yash Sakariya | AI Solution Architect & Forward Deployed Engineer",
    description,
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main className="wrap" id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <Guide />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: [profile.title, profile.role],
              url: new URL("/", origin).href,
              sameAs: [profile.github, profile.linkedin],
              worksFor: { "@type": "Organization", name: profile.company },
            }),
          }}
        />
      </body>
    </html>
  );
}
